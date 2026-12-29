import type { DemoInterestCategory } from "../../../demo/fixtures/interestCategoryFixtures";
import { Check } from "lucide-react";

type InterestCategorySelectorProps = {
    categories: readonly DemoInterestCategory[];
    selectedCategoryIds: readonly string[];
    onToggle: (categoryId: string) => void;
};

/** Native checkboxを維持しながら、興味カテゴリをChipとして表示する。 */
export default function InterestCategorySelector({ categories, selectedCategoryIds, onToggle }: InterestCategorySelectorProps) {
    return (
        <fieldset aria-describedby="interest-category-help">
            <legend className="text-sm font-medium text-brand-primary">
                普段確認したいカテゴリ
            </legend>
            <p id="interest-category-help" className="mt-2 text-sm leading-6 text-slate-600">
                複数選択できます。未選択の場合は、すべてのカテゴリを対象とする想定です。
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
                {categories.map((category) => {
                    const isSelected = selectedCategoryIds.includes(category.id);
                    return (
                        <label key={category.id} className="cursor-pointer">
                            <input type="checkbox" value={category.id} checked={isSelected}
                                onChange={() => onToggle(category.id)} className="peer sr-only" />
                            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 peer-checked:border-brand-accent peer-checked:bg-brand-accent peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-accent peer-focus-visible:ring-offset-2">
                                {isSelected && <Check aria-hidden="true" className="h-4 w-4" />}
                                {category.name}
                            </span>
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
