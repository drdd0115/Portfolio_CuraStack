import { ChevronDown, SlidersHorizontal } from "lucide-react";

export type HistoryDecisionPeriod = "all" | "7days" | "30days";

export type HistoryAdvancedFilters = {
    category: string;
    source: string;
    decisionPeriod: HistoryDecisionPeriod;
};

export const emptyHistoryAdvancedFilters: HistoryAdvancedFilters = {
    category: "",
    source: "",
    decisionPeriod: "all",
};

type HistoryAdvancedFilterProps = {
    isOpen: boolean;
    activeFilterCount: number;
    draftFilters: HistoryAdvancedFilters;
    categories: readonly string[];
    sources: readonly string[];
    onToggle: () => void;
    onDraftChange: (filters: HistoryAdvancedFilters) => void;
    onClearDraft: () => void;
    onApply: () => void;
};


/** 判断履歴の詳細な絞り込み条件をDraftとして編集する。 */
export default function HistoryAdvancedFilter({
    isOpen,
    activeFilterCount,
    draftFilters,
    categories,
    sources,
    onToggle,
    onDraftChange,
    onClearDraft,
    onApply,
}: HistoryAdvancedFilterProps) {
    return (
        <div className="contents">
            <button type="button" onClick={onToggle} aria-expanded={isOpen}
                aria-controls="history-advanced-filter"
                className="col-start-1 row-start-1 inline-flex min-h-11 items-center justify-self-start gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-100">
                <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
                絞り込み
                {activeFilterCount > 0 && (
                    <span className="rounded-full bg-brand-accent px-2 py-0.5 text-xs text-white">
                        {activeFilterCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <form id="history-advanced-filter"
                    onSubmit={(event) => { event.preventDefault(); onApply(); }}
                    className="col-span-2 col-start-1 row-start-2 w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
                    <div className="grid gap-4 md:grid-cols-3">
                        <label>
                            <span className="mb-2 block text-sm font-medium text-brand-primary">カテゴリ</span>
                            <span className="relative block">
                                <select value={draftFilters.category}
                                    onChange={(event) => onDraftChange({ ...draftFilters, category: event.target.value })}
                                    className="min-h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-10 text-sm text-slate-700">
                                    <option value="">すべて</option>
                                    {categories.map((category) => (
                                        <option key={category} value={category}>{category}</option>
                                    ))}
                                </select>
                                <ChevronDown
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                                />
                            </span>
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-medium text-brand-primary">取得元</span>
                            <span className="relative block">
                                <select value={draftFilters.source}
                                    onChange={(event) => onDraftChange({ ...draftFilters, source: event.target.value })}
                                    className="min-h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-10 text-sm text-slate-700">
                                    <option value="">すべて</option>
                                    {sources.map((source) => (
                                        <option key={source} value={source}>{source}</option>
                                    ))}
                                </select>
                                <ChevronDown
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                                />
                            </span>
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-medium text-brand-primary">判断日</span>
                            <span className="relative block">
                                <select value={draftFilters.decisionPeriod}
                                    onChange={(event) => onDraftChange({
                                        ...draftFilters,
                                        decisionPeriod: event.target.value as HistoryDecisionPeriod,
                                    })}
                                    className="min-h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-10 text-sm text-slate-700">
                                    <option value="all">すべて</option>
                                    <option value="7days">直近7日</option>
                                    <option value="30days">直近30日</option>
                                </select>
                                <ChevronDown
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                                />
                            </span>
                        </label>
                    </div>

                    <div className="mt-5 flex flex-wrap justify-end gap-3">
                        <button type="button" onClick={onClearDraft}
                            className="min-h-11 rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                            クリア
                        </button>
                        <button type="submit"
                            className="min-h-11 rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
                            適用
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}
