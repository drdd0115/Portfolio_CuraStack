import { ListChecks } from "lucide-react";
import { articleStatusOptions } from "../constants";
import type { ArticleStatus } from "../../../services/articleApi";

type ArticleStatusFilterProps = {
    value: ArticleStatus | "";
    onChange: (status: ArticleStatus | "") => void;
};

/**
 * ユーザーごとの判断状態を選択し、記事一覧へ即時反映する。
 */
export default function ArticleStatusFilter({ value, onChange }: ArticleStatusFilterProps) {
    return (
        <div className="flex min-w-0 items-start gap-3">
            <ListChecks
                aria-hidden="true"
                className="mt-3 h-5 w-5 shrink-0 text-slate-400"
            />

            <div
                role="group"
                aria-label="ステータスで絞り込む"
                className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2"
            >
                {articleStatusOptions.map((option) => (
                    <button
                        key={option.value || "all"}
                        type="button"
                        onClick={() => onChange(option.value)}
                        aria-pressed={value === option.value}
                        className={[
                            "min-h-11 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors",
                            value === option.value
                                ? "border-brand-accent bg-brand-accent text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-brand-accent",
                        ].join(" ")}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
