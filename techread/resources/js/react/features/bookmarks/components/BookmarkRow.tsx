import { ArrowUpRight, Bookmark } from "lucide-react";
import type { DemoWorkspaceArticle } from "../../../demo/fixtures/workspaceArticleFixtures";
import ArticleStatusBadge from "../../articles/components/ArticleStatusBadge";

type BookmarkRowProps = {
    article: DemoWorkspaceArticle;
}

const articleDateFormatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/** ブックマーク済みの記事を一覧行として表示する。 */
export default function BookmarkRow({ article }: BookmarkRowProps) {
    const publishedDate = article.published_at
        ? articleDateFormatter.format(new Date(article.published_at))
        : null;
    const categoryNames = article.categories.length > 0
        ? article.categories.map((category) => category.name).join("、")
        : "カテゴリなし";

    return (
        <article className="px-4 py-5 md:px-6 md:py-6">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start gap-3">
                        {article.isAvailable ? (
                            <h2 className="min-w-0 flex-1">
                                <a href={article.url} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-start gap-2 text-lg font-semibold leading-7 text-brand-primary hover:text-brand-accent focus-visible:rounded-sm md:text-xl">
                                    <span className="line-clamp-2">{article.title}</span>
                                    <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                                </a>
                            </h2>
                        ) : (
                            <h2 className="min-w-0 flex-1 text-lg font-semibold leading-7 text-slate-500 md:text-xl">
                                {article.title}
                            </h2>
                        )}
                        <ArticleStatusBadge status={article.user_status} />
                    </div>

                    {article.summary && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
                            {article.summary}
                        </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-slate-500">
                        <span className="font-medium text-slate-600">{article.source?.name ?? "取得元不明"}</span>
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

                <span aria-label="ブックマーク済み" title="ブックマーク済み" role="img"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-brand-accent">
                    <Bookmark aria-hidden="true" fill="currentColor" className="h-5 w-5" />
                </span>
            </div>
        </article>
    );
}
