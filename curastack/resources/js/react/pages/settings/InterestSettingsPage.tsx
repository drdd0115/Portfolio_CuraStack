import { useState } from "react";
import { demoInterestCategories } from "../../demo/fixtures/interestCategoryFixtures";
import InterestCategorySelector from "../../features/settings/components/InterestCategorySelector";
import SettingsLayout from "../../features/settings/components/SettingsLayout";

const initialCategoryIds = ["react", "laravel"] as const;

function hasSameSelection(first: readonly string[], second: readonly string[]): boolean {
    return first.length === second.length
        && first.every((categoryId) => second.includes(categoryId));
}

/** Interest Category保存前のUIと操作をLocal Demo Stateで表示する。 */
export default function InterestSettingsPage() {
    const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([
        ...initialCategoryIds,
    ]);
    const [savedCategoryIds, setSavedCategoryIds] = useState<string[]>([
        ...initialCategoryIds,
    ]);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const hasChanges = !hasSameSelection(selectedCategoryIds, savedCategoryIds);

    const handleToggle = (categoryId: string): void => {
        setSelectedCategoryIds((currentIds) =>
            currentIds.includes(categoryId)
                ? currentIds.filter((currentId) => currentId !== categoryId)
                : [...currentIds, categoryId],
        );
        setSuccessMessage(null);
    };

    return (
        <SettingsLayout
            title="興味カテゴリ"
            description="普段よく確認したい技術カテゴリを選択できます。"
        >
            <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm leading-6 text-indigo-800">
                現在はUI確認用のプレビューです。選択内容はサーバーへ保存されません。
            </div>

            {successMessage && (
                <p role="status" className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-700">
                    {successMessage}
                </p>
            )}

            <div className="mt-6">
                <InterestCategorySelector
                    categories={demoInterestCategories}
                    selectedCategoryIds={selectedCategoryIds}
                    onToggle={handleToggle}
                />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-slate-600">{selectedCategoryIds.length}件選択中</p>
                <button type="button" disabled={!hasChanges}
                    onClick={() => {
                        setSavedCategoryIds([...selectedCategoryIds]);
                        setSuccessMessage("プレビュー上の選択状態を更新しました。");
                    }}
                    className="h-12 rounded-lg bg-brand-primary px-6 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
                    {hasChanges ? "選択内容を一時保存" : "保存済み"}
                </button>
            </div>
        </SettingsLayout>
    );
}
