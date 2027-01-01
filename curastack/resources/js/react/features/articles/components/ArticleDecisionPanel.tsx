import type { ArticleStatus } from "../../../services/articleApi";
import { ARTICLE_MEMO_MAX_LENGTH, articleStatusLabels, articleStatusOptions } from "../constants";
import ArticleStatusBadge from "./ArticleStatusBadge";

const decisionStatusDescriptions: Record<ArticleStatus, string> = {
    unselected: "判断前の状態に戻す",
    accepted: "知識として残す",
    pending: "あとで再確認する",
    rejected: "今回は不要",
};

type ArticleDecisionPanelProps = {
    currentStatus: ArticleStatus;
    selectedStatus: ArticleStatus;
    memo: string;
    hasChanges: boolean;
    isSaving: boolean;
    hasError: boolean;
    onStatusChange: (status: ArticleStatus) => void;
    onMemoChange: (memo: string) => void;
    onSave: () => void;
};

/**
 * 保存済みの判断状態を確認し、次に保存するStatusとMemoを編集する。
 */
export default function ArticleDecisionPanel({
    currentStatus,
    selectedStatus,
    memo,
    hasChanges,
    isSaving,
    hasError,
    onStatusChange,
    onMemoChange,
    onSave,
}: ArticleDecisionPanelProps) {
    return (
        <section
            aria-labelledby="article-decision-title"
            className="px-1 py-2"
        >
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-brand-accent">
                        DECISION
                    </p>
                    <h2
                        id="article-decision-title"
                        className="mt-1 text-xl font-semibold text-brand-primary"
                    >
                        判断を記録する
                    </h2>
                </div>

                <ArticleStatusBadge status={currentStatus} />
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600">
                現在の判断を確認し、必要に応じてステータスとメモを更新できます。
            </p>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    onSave();
                }}
                aria-busy={isSaving}
                className="mt-6 space-y-6"
            >
                <fieldset disabled={isSaving}>
                    <legend className="text-sm font-medium text-brand-primary">
                        ステータス
                    </legend>

                    <div className="mt-3 space-y-2">
                        {articleStatusOptions
                            .filter((option) => option.value !== "")
                            .map((option) => {
                                const optionStatus = option.value as ArticleStatus;

                                return (
                                    <label key={optionStatus} className="relative block cursor-pointer">
                                        <input
                                            type="radio"
                                            name="article-decision-status"
                                            value={optionStatus}
                                            checked={selectedStatus === optionStatus}
                                            onChange={() => onStatusChange(optionStatus)}
                                            className="peer sr-only"
                                        />
                                        <span className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border-default bg-bg-surface px-4 py-3 transition-colors hover:border-accent hover:bg-accent-subtle peer-checked:border-accent peer-checked:bg-accent-subtle peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2">
                                            <span className="font-medium text-brand-primary">{option.label}</span>
                                            <span className="text-xs text-slate-500">
                                                {decisionStatusDescriptions[optionStatus]}
                                            </span>
                                        </span>
                                    </label>
                                );
                        })}
                    </div>
                </fieldset>

                <label htmlFor="article-decision-memo" className="block">
                    <span className="text-sm font-medium text-brand-primary">
                        判断メモ
                    </span>
                    <span id="article-decision-memo-help" className="mt-1 block text-xs leading-5 text-slate-500">
                        採用・保留・却下の理由や、後で確認したい点を記録します。
                    </span>

                    <textarea
                        id="article-decision-memo"
                        value={memo}
                        onChange={(event) => onMemoChange(event.target.value)}
                        disabled={isSaving}
                        rows={6}
                        maxLength={ARTICLE_MEMO_MAX_LENGTH}
                        aria-describedby="article-decision-memo-help article-decision-memo-count"
                        placeholder="例：実装パターンが参考になる。次のプロジェクトで試したい。"
                        className="mt-3 w-full resize-y rounded-lg border border-border-default bg-bg-surface px-4 py-3 text-base leading-7 text-text-primary placeholder:text-text-muted disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled-bg disabled:text-disabled-text"
                    />

                    <p id="article-decision-memo-count" className="mt-1 text-right text-xs text-text-muted">
                        {memo.length} / {ARTICLE_MEMO_MAX_LENGTH}
                    </p>
                </label>

                {hasChanges && !isSaving && (
                    <p role="status" className="text-sm text-amber-700">
                        未保存の変更があります。
                    </p>
                )}

                {hasError && (
                    <div
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700"
                    >
                        保存できませんでした。入力内容は保持されています。もう一度お試しください。
                    </div>
                )}

                <button
                    type="submit"
                    disabled={!hasChanges || isSaving}
                    className="min-h-12 w-full rounded-lg bg-brand-primary px-5 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover active:bg-brand-primary-pressed disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSaving
                        ? "保存しています..."
                        : hasChanges
                            ? `${articleStatusLabels[selectedStatus]}として保存する`
                            : "保存済み"}
                </button>
            </form>
        </section>
    );
}
