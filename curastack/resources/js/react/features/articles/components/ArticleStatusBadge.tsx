import type { ArticleStatus } from "../../../services/articleApi";
import { articleStatusLabels } from "../constants";

type ArticleStatusBadgeProps = {
    status: ArticleStatus;
};

const statusClassNames: Record<ArticleStatus, string> = {
    unselected: "border-border-default bg-bg-subtle text-text-muted",
    accepted: "border-success/20 bg-success-subtle text-success",
    pending: "border-warning/20 bg-warning-subtle text-warning",
    rejected: "border-danger/20 bg-danger-subtle text-danger",
};

/**
 * 記事の判断状態をラベルと色で表示する。
 */
export default function ArticleStatusBadge({ status }: ArticleStatusBadgeProps) {
    return (
        <span
            className={[
                "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium",
                statusClassNames[status],
            ].join(" ")}
        >
            {articleStatusLabels[status]}
        </span>
    );
}
