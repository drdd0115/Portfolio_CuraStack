import { ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { demoHistoryArticles, type DecisionStatus } from "../../demo/fixtures/workspaceArticleFixtures";
import HistoryAdvancedFilter, { emptyHistoryAdvancedFilters, type HistoryAdvancedFilters, type HistoryDecisionPeriod } from "../../features/history/components/HistoryAdvancedFilter";
import HistoryRow from "../../features/history/components/HistoryRow";
import HistoryStatusFilter, { type HistoryStatusFilterValue } from "../../features/history/components/HistoryStatusFilter";
import EmptyState from "../../components/states/EmptyState";
import AppTopToolbar from "../../components/AppTopToolbar";

type HistorySortOrder = "newest" | "oldest";

const historyStatuses: readonly DecisionStatus[] = [
    "accepted", "pending", "rejected",
];

const categoryOptions = Array.from(new Set(
    demoHistoryArticles.flatMap((article) =>
        article.categories.map((category) => category.name),
    ),
)).sort((first, second) => first.localeCompare(second, "ja"));

const sourceOptions = Array.from(new Set(
    demoHistoryArticles.flatMap((article) =>
        article.source ? [article.source.name] : [],
    ),
)).sort((first, second) => first.localeCompare(second, "ja"));

const statusCounts: Record<HistoryStatusFilterValue, number> = {
    all: demoHistoryArticles.length,
    accepted: demoHistoryArticles.filter((article) => article.user_status === "accepted").length,
    pending: demoHistoryArticles.filter((article) => article.user_status === "pending").length,
    rejected: demoHistoryArticles.filter((article) => article.user_status === "rejected").length,
};

function isDecisionStatus(status: string | null): status is DecisionStatus {
    return historyStatuses.some((historyStatus) => historyStatus === status);
}

function isWithinDecisionPeriod(decidedAt: string, period: HistoryDecisionPeriod): boolean {
    if (period === "all") return true;
    const periodDays = period === "7days" ? 7 : 30;
    const oldestDate = new Date();
    oldestDate.setDate(oldestDate.getDate() - periodDays);
    return new Date(decidedAt) >= oldestDate;
}

/** Demo Fixtureを使って判断履歴の検索・絞り込みUIを表示する。 */
export default function DecisionHistoryDemoPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const requestedStatus = searchParams.get("status");
    const activeStatus: HistoryStatusFilterValue =
        isDecisionStatus(requestedStatus) ? requestedStatus : "all";

    const [searchInput, setSearchInput] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [draftFilters, setDraftFilters] = useState<HistoryAdvancedFilters>({
        ...emptyHistoryAdvancedFilters,
    });
    const [appliedFilters, setAppliedFilters] = useState<HistoryAdvancedFilters>({
        ...emptyHistoryAdvancedFilters,
    });
    const [sortOrder, setSortOrder] = useState<HistorySortOrder>("newest");

    const filteredArticles = useMemo(() => {
        const normalizedSearch = appliedSearch.trim().toLocaleLowerCase("ja-JP");

        const filtered = demoHistoryArticles.filter((article) => {
            const matchesStatus = activeStatus === "all" || article.user_status === activeStatus;
            const searchableText = [article.title, article.summary ?? "", article.memo ?? ""]
                .join(" ")
                .toLocaleLowerCase("ja-JP");
            const matchesSearch = normalizedSearch === "" || searchableText.includes(normalizedSearch);
            const matchesCategory = appliedFilters.category === ""
                || article.categories.some((category) => category.name === appliedFilters.category);
            const matchesSource = appliedFilters.source === ""
                || article.source?.name === appliedFilters.source;
            const matchesDecisionPeriod = isWithinDecisionPeriod(
                article.decidedAt,
                appliedFilters.decisionPeriod,
            );

            return matchesStatus && matchesSearch && matchesCategory
                && matchesSource && matchesDecisionPeriod;
        });

        return [...filtered].sort((first, second) => {
            const firstTime = new Date(first.decidedAt).getTime();
            const secondTime = new Date(second.decidedAt).getTime();
            return sortOrder === "newest" ? secondTime - firstTime : firstTime - secondTime;
        });
    }, [activeStatus, appliedFilters, appliedSearch, sortOrder]);

    const activeAdvancedFilterCount = [
        appliedFilters.category !== "",
        appliedFilters.source !== "",
        appliedFilters.decisionPeriod !== "all",
    ].filter(Boolean).length;

    const hasFilterCondition = activeStatus !== "all" || activeAdvancedFilterCount > 0;

    let emptyTitle = "まだ判断履歴がありません";
    let emptyDescription = "記事に判断を記録すると、ここから振り返ることができます。";
    if (hasFilterCondition) {
        emptyTitle = "絞り込み条件に一致する判断履歴がありません";
        emptyDescription = "ステータスまたは絞り込み条件を変更して、もう一度お試しください。";
    } else if (appliedSearch.trim() !== "") {
        emptyTitle = "検索条件に一致する判断履歴がありません";
        emptyDescription = "検索キーワードを変更して、もう一度お試しください。";
    }

    const handleStatusChange = (status: HistoryStatusFilterValue): void => {
        const nextSearchParams = new URLSearchParams(searchParams);
        if (status === "all") nextSearchParams.delete("status");
        else nextSearchParams.set("status", status);
        setSearchParams(nextSearchParams, { replace: true });
    };

    const handleFilterToggle = (): void => {
        if (!isFilterOpen) setDraftFilters({ ...appliedFilters });
        setIsFilterOpen((currentValue) => !currentValue);
    };

    const clearAppliedFilters = (): void => {
        const nextSearchParams = new URLSearchParams(searchParams);
        nextSearchParams.delete("status");
        setSearchParams(nextSearchParams, { replace: true });
        setDraftFilters({ ...emptyHistoryAdvancedFilters });
        setAppliedFilters({ ...emptyHistoryAdvancedFilters });
    };

    const emptyAction = hasFilterCondition ? (
        <button type="button" onClick={clearAppliedFilters}
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
            絞り込みをクリア
        </button>
    ) : appliedSearch.trim() !== "" ? (
        <button type="button" onClick={() => { setSearchInput(""); setAppliedSearch(""); }}
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
            検索をクリア
        </button>
    ) : (
        <Link to="/articles"
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
            記事を見る
        </Link>
    );

    const historySearchForm = (
        <form onSubmit={(event) => { event.preventDefault(); setAppliedSearch(searchInput); }} className="flex w-full items-center gap-2">
            <label htmlFor="history-search" className="sr-only">判断履歴を検索</label>
            <div className="relative min-w-0 flex-1">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input id="history-search" type="search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="記事・メモを検索..." className="h-11 w-full rounded-md border border-transparent bg-bg-canvas pl-10 pr-3 text-sm text-text-primary" />
            </div>
            <button type="submit" className="min-h-11 shrink-0 whitespace-nowrap rounded-lg bg-action-primary px-4 text-sm font-semibold text-white hover:bg-action-primary-hover active:bg-action-primary-pressed">検索</button>
        </form>
    );

    return (
        <div className="min-h-full w-full bg-bg-surface">
            <AppTopToolbar search={historySearchForm} />
            <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                <header>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-accent">DECISION HISTORY</p>
                    <h1 className="mt-3 text-3xl font-semibold text-text-primary">判断履歴</h1>
                    <p className="mt-2 text-sm leading-6 text-text-muted">過去に判断した記事とメモを確認し、必要な情報を後から再利用できます。</p>
                </header>

                <div className="mt-8 space-y-5">
                    <HistoryStatusFilter value={activeStatus} counts={statusCounts} onChange={handleStatusChange} />

                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                        <HistoryAdvancedFilter
                            isOpen={isFilterOpen}
                            activeFilterCount={activeAdvancedFilterCount}
                            draftFilters={draftFilters}
                            categories={categoryOptions}
                            sources={sourceOptions}
                            onToggle={handleFilterToggle}
                            onDraftChange={setDraftFilters}
                            onClearDraft={() => setDraftFilters({ ...emptyHistoryAdvancedFilters })}
                            onApply={() => {
                                setAppliedFilters({ ...draftFilters });
                                setIsFilterOpen(false);
                            }}
                        />

                        <label className="col-start-2 row-start-1 flex items-center gap-2 text-sm text-slate-600">
                            <span>並び順</span>
                            <span className="relative block">
                                <select value={sortOrder}
                                    onChange={(event) => setSortOrder(event.target.value as HistorySortOrder)}
                                    className="min-h-11 appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-10 text-sm text-slate-700">
                                    <option value="newest">新しい順</option>
                                    <option value="oldest">古い順</option>
                                </select>
                                <ChevronDown
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                                />
                            </span>
                        </label>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                    <p role="status" className="text-sm text-slate-600">{filteredArticles.length}件</p>
                </div>

                {filteredArticles.length > 0 ? (
                    <section aria-label="判断履歴"
                        className="mt-4 divide-y divide-border-default border-y border-border-default">
                        {filteredArticles.map((article) => (
                            <HistoryRow key={article.id} article={article} />
                        ))}
                    </section>
                ) : (
                    <div className="mt-4">
                        <EmptyState
                            title={emptyTitle}
                            description={emptyDescription}
                            action={emptyAction}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
