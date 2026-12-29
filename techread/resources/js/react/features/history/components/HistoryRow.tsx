import { ArrowUpRight, Bookmark } from "lucide-react";
import type { DemoHistoryArticle } from "../../../demo/fixtures/workspaceArticleFixtures";
import ArticleStatusBadge from "../../articles/components/ArticleStatusBadge";

type HistoryRowProps = { article: DemoHistoryArticle };

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/** 判断済み記事の内容、メモ、判断日を一覧行として表示する。 */
export default function HistoryRow({ article }: HistoryRowProps) {
    const decisionDate = dateFormatter.format(new Date(article.decidedAt));
    const publishedDate = article.published_at
        ? dateFormatter.format(new Date(article.published_at))
        : null;
    const categoryNames = article.categories.length > 0
        ? article.categories.map((category) => category.name).join("、")
        : "カテゴリなし";

    return (
        <article className="px-4 py-5 md:px-6 md:py-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                    {article.isAvailable ? (
                        <h2>
                            <a href={article.url} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-start gap-2 text-lg font-semibold leading-7 text-brand-primary hover:text-brand-accent focus-visible:rounded-sm md:text-xl">
                                <span className="line-clamp-2">{article.title}</span>
                                <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                            </a>
                        </h2>
                    ) : (
                        <h2 className="text-lg font-semibold leading-7 text-slate-500 md:text-xl">
                            {article.title}
                        </h2>
                    )}

                    {article.summary && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
                            {article.summary}
                        </p>
                    )}

                    {article.memo && (
                        <div className="mt-4 border-l-2 border-accent bg-accent-subtle/50 px-4 py-3">
                            <p className="text-[11px] font-bold tracking-wide text-accent">判断メモ</p>
                            <p className="mt-1 line-clamp-2 text-sm leading-6 text-text-secondary">{article.memo}</p>
                        </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-slate-500">
                        <span className="font-medium text-slate-700">判断日 {decisionDate}</span>
                        <span aria-hidden="true" className="text-slate-300">•</span>
                        <span>{article.source?.name ?? "取得元不明"}</span>
                        <span aria-hidden="true" className="text-slate-300">•</span>
                        <span className="min-w-0 break-words">{categoryNames}</span>
                        {publishedDate && (<>
                            <span aria-hidden="true" className="text-slate-300">•</span>
                            <time dateTime={article.published_at ?? undefined}>公開日 {publishedDate}</time>
                        </>)}
                    </div>

                    {!article.isAvailable && (
                        <p className="mt-3 text-sm font-medium text-amber-700">
                            元記事のリンクを現在確認できません
                        </p>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                    <ArticleStatusBadge status={article.user_status} />
                    {article.isBookmarked && (
                        <span aria-label="ブックマーク済み" title="ブックマーク済み" role="img"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-brand-accent">
                            <Bookmark aria-hidden="true" fill="currentColor" className="h-4 w-4" />
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}
