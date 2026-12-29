import { articleStatusLabels } from "../../articles/constants";
import type { DecisionStatus } from "../../../demo/fixtures/workspaceArticleFixtures";

export type HistoryStatusFilterValue = "all" | DecisionStatus;

type HistoryStatusCounts = Record<HistoryStatusFilterValue, number>;

type HistoryStatusFilterProps = {
    value: HistoryStatusFilterValue;
    counts: HistoryStatusCounts;
    onChange: (status: HistoryStatusFilterValue) => void;
};

const historyStatusOptions: readonly HistoryStatusFilterValue[] = [
    "all", "accepted", "pending", "rejected",
];

/** 判断履歴のステータスを絞り込むボタン群を表示する。 */
export default function HistoryStatusFilter({ value, counts, onChange }: HistoryStatusFilterProps) {
    return (
        <div role="group" aria-label="判断ステータスで絞り込む" className="overflow-x-auto">
            <div className="flex min-w-max border-b border-border-default">
                {historyStatusOptions.map((status) => {
                    const label = status === "all" ? "すべて" : articleStatusLabels[status];
                    const isActive = value === status;
                    return (
                        <button key={status} type="button" onClick={() => onChange(status)} aria-pressed={isActive}
                            className={["inline-flex min-h-11 items-center gap-2 border-b-2 px-4 text-sm font-medium", isActive ? "border-accent text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"].join(" ")}>
                            {label}
                            <span className="rounded-full bg-bg-subtle px-2 py-0.5 text-xs text-text-muted">{counts[status]}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
