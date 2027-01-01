import { ChevronLeft, ChevronRight, Filter, RefreshCw, Search } from "lucide-react";
import ArticleListSkeleton from "../features/articles/components/ArticleListSkeleton";
import ArticleCard from "../features/articles/components/ArticleCard";
import { useArticleListSearchParams } from "../features/articles/hooks/useArticleListSearchParams";
import { useArticlesQuery } from "../features/articles/hooks/useArticlesQuery";
import { useCategoriesQuery } from "../features/articles/hooks/useCategoriesQuery";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { messageTimings } from "../features/articles/messageTimings";
import { useStartArticleFetchMutation } from "../features/articles/hooks/useStartArticleFetchMutation";
import { useArticleFetchRunQuery } from "../features/articles/hooks/useArticleFetchRunQuery";
import { useActiveArticleFetchRunQuery } from "../features/articles/hooks/useActiveArticleFetchRunQuery";
import type { ArticleFetchStatus } from "../services/articleFetchApi";
import ArticleStatusFilter from "../features/articles/components/ArticleStatusFilter";
import ArticlePublishedDateFilter from "../features/articles/components/ArticlePublishedDateFilter";
import PageErrorState from "../components/states/PageErrorState";
import EmptyState from "../components/states/EmptyState";
import AppTopToolbar from "../components/AppTopToolbar";

type ArticleFetchButtonState = {
    label: string;
    isRunning: boolean;
};

function getArticleFetchButtonState(isRestoring: boolean, isStarting: boolean, status: ArticleFetchStatus | undefined): ArticleFetchButtonState {
    if (isRestoring) {
        return {
            label: "確認中...",
            isRunning: true,
        };
    }

    if (isStarting) {
        return {
            label: "受付中...",
            isRunning: true,
        };
    }

    switch (status) {
        case "queued":
            return {
                label: "更新待ち...",
                isRunning: true,
            };

        case "processing":
            return {
                label: "更新中...",
                isRunning: true,
            };

        default:
            return {
                label: "記事更新",
                isRunning: false,
            };
    }
}

/**
 * 記事一覧画面を表示する。
 *
 * URLクエリと画面状態を同期しながら、検索、カテゴリ絞り込み、
 * 記事取得、更新結果メッセージの表示をまとめて扱う。
 */
export default function ArticleListPage() {
    const { queryParams, form, actions } = useArticleListSearchParams();
    const { data, isLoading, isFetching, error, refetch } = useArticlesQuery(queryParams);
    const {
        data: categories,
        isLoading: isCategoriesLoading,
        error: categoriesError,
    } = useCategoriesQuery();

    const location = useLocation();
    const navigate = useNavigate();
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isToastVisible, setIsToastVisible] = useState(false);

    const queryClient = useQueryClient();
    const startFetchMutation = useStartArticleFetchMutation();
    const activeFetchRunQuery = useActiveArticleFetchRunQuery();
    const [activeFetchRunId, setActiveFetchRunId] = useState<string | null>(null);
    const [refreshErrorMessage, setRefreshErrorMessage] = useState<string | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const fetchRunQuery = useArticleFetchRunQuery(activeFetchRunId);

    const restoredActiveRunRef = useRef(false);
    const handledTerminalRunIdRef = useRef<string | null>(null);

    // 詳細画面から戻った直後だけ、保存完了メッセージを表示する
    useEffect(() => {
        const state = location.state as { toastMessage?: string } | null;
        const message = state?.toastMessage;

        if (!message) return;

        setToastMessage(message);
        setIsToastVisible(true);

        const fadeTimerId = window.setTimeout(() => {
            setIsToastVisible(false);
        }, messageTimings.fadeOutStartMs);

        const removeTimerId = window.setTimeout(() => {
            setToastMessage(null);

            // 戻る・再読み込みで同じメッセージが再表示されないよう履歴のstateを消す
            navigate(`${location.pathname}${location.search}`, {
                replace: true,
                state: null,
            });
        }, messageTimings.removeMs);

        return () => {
            window.clearTimeout(fadeTimerId);
            window.clearTimeout(removeTimerId);
        };
    }, [location.state, location.pathname, location.search, navigate]);


    const [refreshMessage, setRefreshMessage] = useState<string | null>(null);
    const [isRefreshMessageVisible, setIsRefreshMessageVisible] = useState(false);
    const [isRefreshErrorVisible, setIsRefreshErrorVisible] = useState(false);

    // Jobの完了結果は一覧内の通知として一定時間だけ表示する
    useEffect(() => {
        if (refreshMessage === null) return;

        setIsRefreshMessageVisible(true);

        const fadeTimerId = window.setTimeout(() => {
            setIsRefreshMessageVisible(false);
        }, messageTimings.fadeOutStartMs);

        const removeTimerId = window.setTimeout(() => {
            setRefreshMessage(null);
        }, messageTimings.removeMs);

        return () => {
            window.clearTimeout(fadeTimerId);
            window.clearTimeout(removeTimerId);
        };
    }, [refreshMessage]);

    // 受付エラーとJob失敗を同じ表示時間で通知する
    useEffect(() => {
        if (refreshErrorMessage === null) return;

        setIsRefreshErrorVisible(true);

        const fadeTimerId = window.setTimeout(() => {
            setIsRefreshErrorVisible(false);
        }, messageTimings.fadeOutStartMs);

        const removeTimerId = window.setTimeout(() => {
            setRefreshErrorMessage(null);
        }, messageTimings.removeMs);

        return () => {
            window.clearTimeout(fadeTimerId);
            window.clearTimeout(removeTimerId);
        };
    }, [refreshErrorMessage]);

    // 再読み込み後も、すでに実行中の記事更新を引き続き監視する
    useEffect(() => {
        if (restoredActiveRunRef.current || activeFetchRunQuery.isPending) {
            return;
        }

        restoredActiveRunRef.current = true;
        const activeRun = activeFetchRunQuery.data?.data;

        if (activeRun) {
            setActiveFetchRunId(activeRun.id);
        }
    }, [activeFetchRunQuery.data,activeFetchRunQuery.isPending,]);

    useEffect(() => {
        const run = fetchRunQuery.data?.data;

        if (!run ||
            (run.status !== "succeeded" && run.status !== "failed") ||
            handledTerminalRunIdRef.current === run.id)
        {
            return;
        }

        handledTerminalRunIdRef.current = run.id;

        if (run.status === "succeeded") {
            // 検索条件ごとの記事一覧キャッシュをまとめて最新状態へ更新する
            void queryClient.invalidateQueries({
                queryKey: ["articles"],
            });

            setRefreshMessage(
                `記事更新が完了しました。新規：${run.created_count}件 / 更新：${run.updated_count}件`
            );
        } else {
            setRefreshErrorMessage(
                "記事更新に失敗しました。時間をおいて再度お試しください。"
            );
        }

        setActiveFetchRunId(null);
    }, [fetchRunQuery.data, queryClient,]);

    const fetchStatus = fetchRunQuery.data?.data.status;

    const articleFetchButtonState = getArticleFetchButtonState(
        activeFetchRunQuery.isPending,
        startFetchMutation.isPending,
        fetchStatus
    );

    // 新しい記事更新を始める前に、前回の通知状態を解除する
    const handleRefresh = () => {
        setRefreshMessage(null);
        setRefreshErrorMessage(null);
        handledTerminalRunIdRef.current = null;

        startFetchMutation.reset();

        startFetchMutation.mutate(undefined, {
            onSuccess: (response) => {
                setActiveFetchRunId(response.data.id);
            },
            onError: () => {
                setRefreshErrorMessage(
                    "記事更新の受付に失敗しました。"
                );
            },
        });
    };

    const hasKeyword = Boolean(queryParams.keyword);

    const hasNonKeywordFilters = Boolean(
        queryParams.category_id ||
        queryParams.status ||
        queryParams.published_from ||
        queryParams.published_to
    );

    const activeDetailFilterCount = [
        queryParams.status,
        queryParams.published_from || queryParams.published_to,
    ].filter(Boolean).length;

    let emptyTitle = "まだ記事がありません";
    let emptyDescription =
        "記事更新を実行すると、取得した技術記事がここに表示されます。";

    if (hasNonKeywordFilters) {
        emptyTitle = "絞り込み条件に一致する記事がありません";
        emptyDescription =
            "絞り込み条件を変更して、もう一度お試しください。";
    } else if (hasKeyword) {
        emptyTitle = "検索条件に一致する記事がありません";
        emptyDescription =
            "検索キーワードを変更して、もう一度お試しください。";
    }

    const emptyAction = hasNonKeywordFilters ? (
        <button type="button" onClick={actions.clearFilters}
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
            絞り込みをクリア
        </button>
    ) : hasKeyword ? (
        <button type="button" onClick={actions.clearKeyword}
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
            検索をクリア
        </button>
    ) : undefined;

    const displayedArticleRange = data && data.meta.total > 0
        ? `${data.meta.from}〜${data.meta.to} / ${data.meta.total}件`
        : "0件";

    const articleSearchForm = (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                actions.applySearch();
            }}
            role="search"
            className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 sm:flex-row"
        >
            <label className="relative flex-1">
                <span className="sr-only">記事をキーワードで検索</span>
                <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted"
                />
                <input
                    type="search"
                    value={form.keywordInput}
                    onChange={(event) => form.setKeywordInput(event.target.value)}
                    maxLength={100}
                    autoComplete="off"
                    placeholder="記事を検索..."
                    className="h-11 w-full appearance-none rounded-lg border border-border-default bg-bg-subtle pl-12 pr-4 text-sm text-text-primary placeholder:text-text-muted"
                />
            </label>

            <button
                type="submit"
                className="h-11 rounded-lg bg-action-primary px-5 text-sm font-semibold text-white hover:bg-action-primary-hover active:bg-action-primary-pressed"
            >
                検索
            </button>

            {(form.keywordInput !== "" || queryParams.keyword) && (
                <button
                    type="button"
                    onClick={actions.clearKeyword}
                    className="h-11 rounded-lg border border-border-default bg-bg-surface px-4 text-sm font-semibold text-text-secondary hover:bg-bg-subtle"
                >
                    検索を解除
                </button>
            )}
        </form>
    );

    if (isLoading) {
        return (
            <div className="min-h-full w-full bg-bg-surface">
                <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                    <header className="mb-8">
                        <p className="text-sm font-medium text-brand-accent">WORKSPACE</p>
                        <h1 className="mt-2 text-2xl font-semibold text-brand-primary md:text-3xl">
                            記事一覧
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            集めた技術情報を確認し、次に活かす判断を残します。
                        </p>
                    </header>

                    <ArticleListSkeleton />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-full w-full bg-bg-surface">
                <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                    <PageErrorState
                        title="記事を表示できませんでした"
                        description="通信状況を確認して、もう一度お試しください。"
                        onRetry={() => { void refetch(); }}
                    />
                </div>
            </div>
        );
    }

    return (
        <>
            {toastMessage && (
                <div
                    role="status"
                    className={[
                        "w-full max-w-md rounded-lg border border-emerald-200 bg-white px-5 py-3 text-sm text-emerald-700 shadow-lg transition-opacity duration-700 motion-reduce:transition-none",
                        isToastVisible ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                >
                    {toastMessage}
                </div>
            )}

            <AppTopToolbar search={articleSearchForm} />

            <div className="min-h-full w-full bg-bg-surface">
                <div className="mx-auto max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                    <header className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-[11px] font-bold tracking-[0.18em] text-accent">
                                LIBRARY / ALL
                            </p>
                            <h1 className="mt-3 text-[32px] font-bold leading-[43px] text-text-primary">
                                すべての記事
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-text-muted">
                                見つけた記事を判断し、必要に応じてブックマークします。
                            </p>
                            {data && (
                                <p className="mt-3 text-xs leading-5 text-text-muted">
                                    {displayedArticleRange}
                                </p>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={handleRefresh}
                            disabled={articleFetchButtonState.isRunning}
                            aria-busy={articleFetchButtonState.isRunning}
                            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-border-default bg-bg-surface px-4 text-sm font-semibold text-action-primary transition-colors hover:bg-bg-subtle disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text md:self-auto"
                        >
                            <RefreshCw
                                aria-hidden="true"
                                className={[
                                    "h-4 w-4",
                                    articleFetchButtonState.isRunning
                                        ? "animate-spin motion-reduce:animate-none"
                                        : "",
                                ].join(" ")}
                            />
                            {articleFetchButtonState.label}
                        </button>
                    </header>

                    {articleFetchButtonState.isRunning && (
                        <div role="status" aria-live="polite"
                            className="mb-5 flex items-start gap-3 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
                            <RefreshCw aria-hidden="true"
                                className="mt-0.5 h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none" />
                            <div>
                                <p className="font-medium">{articleFetchButtonState.label}</p>
                                <p className="mt-1 text-indigo-700">
                                    更新中も現在の記事一覧と検索条件はそのまま利用できます。
                                </p>
                            </div>
                        </div>
                    )}

                    {isFetching && !isLoading && (
                        <p role="status" className="sr-only">
                            記事一覧を更新しています。
                        </p>
                    )}

                    <section aria-label="記事一覧の表示条件" className="mb-6">
                        <div className="flex flex-col gap-3 border-b border-border-default md:flex-row md:items-end md:justify-between">
                            <div
                                role="group"
                                aria-label="カテゴリで絞り込む"
                                className="flex min-w-0 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => actions.applyCategory("")}
                                    aria-pressed={form.categoryIdInput === ""}
                                    className={[
                                        "min-h-11 whitespace-nowrap border-b-2 px-3 text-sm transition-colors",
                                        form.categoryIdInput === ""
                                            ? "border-accent font-semibold text-text-primary"
                                            : "border-transparent text-text-muted hover:text-text-primary",
                                    ].join(" ")}
                                >
                                    すべて
                                </button>

                                {isCategoriesLoading && (
                                    <span role="status" className="inline-flex min-h-11 items-center px-3 text-sm text-text-muted">
                                        カテゴリを読み込み中...
                                    </span>
                                )}

                                {categories?.data.map((category) => (
                                    <button
                                        type="button"
                                        key={category.id}
                                        onClick={() => actions.applyCategory(String(category.id))}
                                        disabled={isCategoriesLoading || Boolean(categoriesError)}
                                        aria-pressed={form.categoryIdInput === String(category.id)}
                                        className={[
                                            "min-h-11 whitespace-nowrap border-b-2 px-3 text-sm transition-colors disabled:cursor-not-allowed disabled:text-disabled-text",
                                            form.categoryIdInput === String(category.id)
                                                ? "border-accent font-semibold text-text-primary"
                                                : "border-transparent text-text-muted hover:text-text-primary",
                                        ].join(" ")}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsFilterOpen((current) => !current)}
                                aria-expanded={isFilterOpen}
                                aria-controls="article-filter-panel"
                                className="mb-2 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg px-3 text-sm font-semibold text-text-secondary hover:bg-bg-subtle md:self-auto"
                            >
                                <Filter aria-hidden="true" className="h-4 w-4" />
                                絞り込み
                                {activeDetailFilterCount > 0 && (
                                    <span className="inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-accent-subtle px-1.5 text-xs text-accent">
                                        {activeDetailFilterCount}
                                    </span>
                                )}
                            </button>
                        </div>

                        {isFilterOpen && (
                            <div
                                id="article-filter-panel"
                                className="mt-4 border border-border-default bg-bg-surface p-4 md:p-6"
                            >
                                <div className="space-y-6">
                                    <div>
                                        <p className="mb-3 text-sm font-semibold text-text-primary">
                                            判断ステータス
                                        </p>
                                        <ArticleStatusFilter
                                            value={form.statusInput}
                                            onChange={(status) => actions.applyStatus(status)}
                                        />
                                    </div>

                                    <div>
                                        <p className="mb-3 text-sm font-semibold text-text-primary">
                                            公開日
                                        </p>
                                        <ArticlePublishedDateFilter
                                            from={form.publishedFromInput}
                                            to={form.publishedToInput}
                                            onApply={actions.applyPublishedDateRange}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>

                    {/* メッセージ領域の高さを確保し、表示・非表示時のレイアウトずれを抑える */}
                    <div className="mb-6 min-h-10 text-sm">
                        {refreshMessage && (
                            <p
                                role="status"
                                className={[
                                    "w-full rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-emerald-700 transition-opacity duration-700",
                                    isRefreshMessageVisible ? "opacity-100" : "opacity-0",
                                ].join(" ")}
                            >
                                {refreshMessage}
                            </p>
                        )}

                        {refreshErrorMessage && (
                            <p
                                role="alert"
                                className={[
                                    "w-full rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-rose-700 transition-opacity duration-700",
                                    isRefreshErrorVisible ? "opacity-100" : "opacity-0",
                                ].join(" ")}
                            >
                                {refreshErrorMessage}
                            </p>
                        )}

                        {categoriesError && (
                            <p
                                role="status"
                                className="w-full rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-amber-700"
                            >
                                カテゴリの取得に失敗しました。
                            </p>
                        )}

                        {fetchRunQuery.hasPollingTimedOut && (
                            <p
                                role="status"
                                className="w-full rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-amber-700"
                            >
                                記事更新に時間がかかっています。しばらくしてから画面を再読み込みしてください。
                            </p>
                        )}
                    </div>

                    {data && data.data.length > 0 ? (
                        <div className="mb-8 divide-y divide-border-default border-y border-border-default">
                            {data.data.map((article) => (
                                <ArticleCard key={article.id} article={article} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            title={emptyTitle}
                            description={emptyDescription}
                            action={emptyAction}
                        />
                    )}

                    {data && data.meta.last_page > 1 && (
                        <nav
                            aria-label="記事一覧のページ切り替え"
                            className="flex items-center justify-center gap-3"
                        >
                            <button
                                type="button"
                                disabled={data.meta.current_page <= 1}
                                onClick={() => actions.movePage(data.meta.current_page - 1)}
                                className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
                            >
                                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                                前へ
                            </button>

                            <span className="px-2 text-sm text-slate-600" aria-current="page">
                                {data.meta.current_page} / {data.meta.last_page}
                            </span>

                            <button
                                type="button"
                                disabled={ data.meta.current_page >= data.meta.last_page }
                                onClick={() => actions.movePage(data.meta.current_page + 1)}
                                className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
                            >
                                次へ
                                <ChevronRight aria-hidden="true" className="h-4 w-4" />
                            </button>
                        </nav>
                    )}
                </div>
            </div>
        </>
    );
}
