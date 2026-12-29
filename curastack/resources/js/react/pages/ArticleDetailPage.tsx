import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ArticleDecisionPanel from "../features/articles/components/ArticleDecisionPanel";
import ArticleDetailSkeleton from "../features/articles/components/ArticleDetailSkeleton";
import ArticleInsightsPreview from "../features/articles/components/ArticleInsightsPreview";
import { useArticleQuery } from "../features/articles/hooks/useArticleQuery";
import { useUpdateArticleUserStateMutation } from "../features/articles/hooks/useUpdateArticleUserStateMutation";
import type { ArticleStatus } from "../services/articleApi";
import { HTTP_STATUS, isHttpStatusError } from "../services/httpError";
import PageErrorState from "../components/states/PageErrorState";

const articleDateFormatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/**
 * 記事が存在しない場合の案内を表示する。
 */
function ArticleNotFoundState() {
    return (
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
                <h1 className="text-lg font-semibold text-brand-primary">
                    記事が見つかりません
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                    記事一覧へ戻り、別の記事を選択してください。
                </p>

                <Link
                    to="/articles"
                    className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover"
                >
                    記事一覧へ戻る
                </Link>
            </div>
        </div>
    );
}

/**
 * 記事詳細画面を表示する。
 *
 * 記事概要を確認し、ログインユーザーごとのステータスとメモを更新する。
 */
export default function ArticleDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { data, isLoading, error, refetch } = useArticleQuery(id);
    const article = data?.data;

    const [status, setStatus] = useState<ArticleStatus>("unselected");
    const [memo, setMemo] = useState("");

    const mutation = useUpdateArticleUserStateMutation(article?.id ?? 0);
    const navigate = useNavigate();

    // APIから取得した保存済み状態を、編集用Draftの初期値へ反映する
    useEffect(() => {
        if (!article) return;

        setStatus(article.user_status);
        setMemo(article.memo ?? "");
    }, [article]);

    if (isLoading) {
        return (
            <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                <div className="mb-6 h-11 w-36 animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none" />
                <ArticleDetailSkeleton />
            </div>
        );
    }

    if (isHttpStatusError(error, HTTP_STATUS.NOT_FOUND)) {
        return <ArticleNotFoundState />;
    }

    if (error) {
        return (
            <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                <PageErrorState
                    title="記事を表示できませんでした"
                    description="通信状況を確認して、もう一度お試しください。"
                    onRetry={() => { void refetch(); }}
                />
            </div>
        );
    }

    if (!article) {
        return <ArticleNotFoundState />;
    }

    const normalizedMemo = memo.trim() === "" ? null : memo;
    const hasChanges = status !== article.user_status || normalizedMemo !== article.memo;

    const publishedDate = article.published_at
        ? articleDateFormatter.format(new Date(article.published_at))
        : null;

    const categoryNames = article.categories.length > 0
        ? article.categories.map((category) => category.name).join("、")
        : "カテゴリなし";

    const handleStatusChange = (nextStatus: ArticleStatus): void => {
        mutation.reset();
        setStatus(nextStatus);
    };

    const handleMemoChange = (nextMemo: string): void => {
        mutation.reset();
        setMemo(nextMemo);
    };

    const handleSave = (): void => {
        const payload: {
            status?: ArticleStatus;
            memo?: string | null;
        } = {};

        // APIは部分更新に対応しているため、保存済み値から変わった項目だけを送信する
        if (status !== article.user_status) {
            payload.status = status;
        }

        if (normalizedMemo !== article.memo) {
            payload.memo = normalizedMemo;
        }

        if (Object.keys(payload).length === 0) {
            return;
        }

        mutation.mutate(payload, {
            onSuccess: () => {
                // A5では既存仕様を維持し、保存後は一覧へ戻って完了通知を表示する
                navigate("/articles", {
                    state: {
                        toastMessage: "保存しました。",
                    },
                });
            },
        });
    };

    return (
        <div className="w-full bg-bg-surface">
            <div className="border-b border-border-default px-4 py-4 md:px-6">
                <div className="mx-auto w-full max-w-[1200px]">
                    <Link to="/articles" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent">
                        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                        すべての記事
                    </Link>
                </div>
            </div>

            <div className="mx-auto grid w-full max-w-[1200px] lg:grid-cols-[minmax(0,1fr)_352px]">
                <article className="min-w-0 px-4 py-8 md:px-10 lg:px-14 lg:py-12">
                    <p className="text-xs font-medium text-text-muted">{categoryNames || "カテゴリなし"}</p>
                    <h1 className="mt-6 text-3xl font-semibold leading-tight text-text-primary md:text-4xl">{article.title}</h1>
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-border-default pb-7">
                        <div>
                            <p className="font-medium text-text-secondary">{article.source?.name ?? "取得元不明"}</p>
                            {publishedDate && <p className="mt-1 text-xs text-text-muted"><time dateTime={article.published_at ?? undefined}>{publishedDate}</time></p>}
                        </div>
                        <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border-default px-4 text-sm font-medium text-text-primary hover:bg-bg-subtle">
                            元記事を開く<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                    </div>
                    {article.summary && (
                        <section className="mt-8 border-l-2 border-accent bg-accent-subtle/50 px-5 py-5">
                            <p className="text-[11px] font-bold tracking-[0.16em] text-accent">SUMMARY</p>
                            <p className="mt-3 text-base leading-8 text-text-secondary">{article.summary}</p>
                        </section>
                    )}
                    <ArticleInsightsPreview categories={article.categories.map((category) => category.name)} />
                </article>

                <aside className="border-t border-border-default bg-bg-subtle px-4 py-6 md:px-6 lg:min-h-[calc(100dvh-7rem)] lg:border-l lg:border-t-0">
                    <ArticleDecisionPanel
                        currentStatus={article.user_status}
                        selectedStatus={status}
                        memo={memo}
                        hasChanges={hasChanges}
                        isSaving={mutation.isPending}
                        hasError={mutation.isError}
                        onStatusChange={handleStatusChange}
                        onMemoChange={handleMemoChange}
                        onSave={handleSave}
                    />
                </aside>
            </div>
        </div>
    );
}
