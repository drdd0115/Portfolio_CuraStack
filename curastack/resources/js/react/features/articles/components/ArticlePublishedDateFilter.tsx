import type { PublishedDateRange } from "../types";
import { createRecentDateRange } from "../publishedDatePresets";
import { useEffect, useState } from "react";

type ArticlePublishedDateFilterProps = {
    from: string;
    to: string;
    onApply: (range: PublishedDateRange) => void;
};

/**
 * 記事の公開日を指定期間で絞り込む。
 */
export default function ArticlePublishedDateFilter({ from, to, onApply }: ArticlePublishedDateFilterProps) {
    const [fromInput, setFromInput] = useState(from);
    const [toInput, setToInput] = useState(to);
    const [dateError, setDateError] = useState<string | null>(null);

    useEffect(() => {
        setFromInput(from);
        setToInput(to);
        setDateError(null);
    }, [from, to]);

    const todayRange = createRecentDateRange(1);
    const today = todayRange.to;
    const sevenDaysRange = createRecentDateRange(7);
    const thirtyDaysRange = createRecentDateRange(30);
    const startDateMax = toInput !== "" && toInput < today ? toInput : today;

    function handleApply() {
        const hasFutureDate =
            (fromInput !== "" && fromInput > today) || (toInput !== "" && toInput > today);

        if (hasFutureDate) {
            setDateError("公開日は今日以前の日付を選択してください。");
            return;
        }

        if (fromInput !== "" && toInput !== "" && fromInput > toInput) {
            setDateError("終了日は開始日以降の日付を選択してください。");
            return;
        }

        setDateError(null);
        onApply({ from: fromInput, to: toInput });
    }

    function handleClear() {
        setFromInput("");
        setToInput("");
        setDateError(null);
        onApply({ from: "", to: "" });
    }

    function handlePreset(days: number) {
        const range = createRecentDateRange(days);

        setFromInput(range.from);
        setToInput(range.to);
        setDateError(null);
        onApply(range);
    }

    const isAllSelected = from === "" && to === "";

    function isSameRange(range: PublishedDateRange): boolean {
        return (from === range.from && to === range.to);
    }

    return (
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:p-5">
            <div
                role="group"
                aria-label="公開日のよく使う条件"
                className="flex gap-2 overflow-x-auto pb-2"
            >
                {[
                    { label: "すべて", days: null, range: null },
                    { label: "今日", days: 1, range: todayRange },
                    { label: "直近7日", days: 7, range: sevenDaysRange },
                    { label: "直近30日", days: 30, range: thirtyDaysRange },
                ].map((preset) => {
                    const isSelected = preset.range ? isSameRange(preset.range) : isAllSelected;

                    return (
                        <button
                            key={preset.label}
                            type="button"
                            onClick={() => {
                                if (preset.days === null) {
                                    handleClear();
                                    return;
                                }

                                handlePreset(preset.days);
                            }}
                            aria-pressed={isSelected}
                            className={[
                                "min-h-11 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors",
                                isSelected
                                    ? "border-brand-accent bg-brand-accent text-white"
                                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-brand-accent",
                            ].join(" ")}
                        >
                            {preset.label}
                        </button>
                    );
                })}
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
                <label className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-brand-primary">開始日</span>
                    <input
                        type="date"
                        value={fromInput}
                        max={startDateMax}
                        aria-invalid={dateError !== null}
                        aria-describedby={dateError ? "published-date-error" : undefined}
                        onChange={(event) => {
                            setFromInput(event.target.value);
                            setDateError(null);
                        }}
                        className="h-12 rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900"
                    />
                </label>

                <label className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-brand-primary">終了日</span>
                    <input
                        type="date"
                        value={toInput}
                        min={fromInput || undefined}
                        max={today}
                        aria-invalid={dateError !== null}
                        aria-describedby={dateError ? "published-date-error" : undefined}
                        onChange={(event) => {
                            setToInput(event.target.value);
                            setDateError(null);
                        }}
                        className="h-12 rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900"
                    />
                </label>

                <div className="flex gap-2 md:col-span-2 lg:col-span-1">
                    <button
                        type="button"
                        onClick={handleApply}
                        className="h-12 flex-1 rounded-lg bg-brand-primary px-5 text-base font-medium text-white hover:bg-brand-primary-hover lg:flex-none"
                    >
                        適用
                    </button>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="h-12 flex-1 rounded-lg border border-slate-300 bg-white px-5 text-base text-slate-700 hover:bg-slate-100 lg:flex-none"
                    >
                        解除
                    </button>
                </div>
            </div>

            {dateError && (
                <p
                    id="published-date-error"
                    role="alert"
                    className="mt-3 text-sm leading-6 text-rose-700"
                >
                    {dateError}
                </p>
            )}
        </div>
    );
}
