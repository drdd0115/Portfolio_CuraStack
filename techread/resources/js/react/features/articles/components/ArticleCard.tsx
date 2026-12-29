import { Link } from "react-router-dom";
import type { Article } from "../../../services/articleApi";
import ArticleStatusBadge from "./ArticleStatusBadge";

type ArticleCardProps = {
    article: Article;
};

const articleDateFormatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/**
 * 記事一覧に、概要と現在の判断状態を表示する。
 */
export default function ArticleCard({ article }: ArticleCardProps) {
    const publishedDate = article.published_at
        ? articleDateFormatter.format(new Date(article.published_at))
        : null;

    const categoryNames = article.categories.length > 0
        ? article.categories.map((category) => category.name).join("、")
        : "カテゴリなし";

    const sourceName = article.source?.name ?? "不明";
    const sourceInitial = sourceName.trim().charAt(0).toUpperCase() || "?";

    return (
        <article className="border-l-2 border-transparent transition-colors hover:border-accent hover:bg-bg-subtle">
            <Link
                to={`/articles/${article.id}`}
                className="block px-3 py-5 focus-visible:outline-none md:px-4"
            >
                <div className="flex items-start gap-3 md:gap-4">
                    <div
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-subtle text-sm font-bold text-accent"
                    >
                        {sourceInitial}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                            <h2 className="line-clamp-3 text-base font-semibold leading-7 text-text-primary md:line-clamp-2">
                                {article.title}
                            </h2>

                            <div className="shrink-0">
                                <ArticleStatusBadge
                                    status={article.user_status}
                                />
                            </div>
                        </div>

                        {article.summary && (
                            <p className="mt-1 line-clamp-2 text-sm leading-6 text-text-muted">
                                {article.summary}
                            </p>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-text-muted">
                            <span className="font-medium text-text-secondary">
                                {sourceName}
                            </span>

                            <span aria-hidden="true">・</span>

                            <span>{categoryNames}</span>

                            {publishedDate && (
                                <>
                                    <span aria-hidden="true">・</span>
                                    <time dateTime={article.published_at ?? undefined}>
                                        {publishedDate}
                                    </time>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </Link>
        </article>
    );
}
