type ArticleInsightsPreviewProps = {
    categories: string[];
};

const previewInsights = {
    firstSection: {
        heading: "記事の要点を整理する",
        body: "この記事で扱われている課題や提案を整理し、既存の仕組みや運用方針と照らして確認します。すべてをそのまま取り入れるのではなく、自分の目的に合う部分を見極めます。",
    },
    highlight:
        "判断するときは、技術的に実現できるかだけでなく、利用者にとって自然な流れになっているかも確認します。",
    secondSection: {
        heading: "小さな単位から検証する",
        body: "既存の機能へ段階的に適用し、更新タイミングやエラー時の表示を確認します。得られた判断を記録しておくことで、別の記事や今後の開発にも再利用できます。",
    },
};

/**
 * 将来実装する記事要点生成機能の表示イメージを示す。
 *
 * 現在はプレビュー用の固定データを表示し、
 * 要点生成APIの実装後に取得データへ置き換える。
 */
export default function ArticleInsightsPreview({ categories }: ArticleInsightsPreviewProps) {
    return (
        <section
            aria-labelledby="article-insights-preview-heading"
            className="mt-12"
        >
            <div className="flex flex-wrap items-center gap-3">
                <p
                    id="article-insights-preview-heading"
                    className="text-[11px] font-bold tracking-[0.16em] text-accent"
                >
                    ARTICLE INSIGHTS
                </p>

                <span className="rounded-full bg-accent-subtle px-2.5 py-1 text-xs font-medium text-accent">
                    表示例
                </span>
            </div>

            <div className="mt-6">
                <h2 className="text-xl font-semibold leading-8 text-text-primary">
                    {previewInsights.firstSection.heading}
                </h2>

                <p className="mt-3 text-base leading-8 text-text-secondary">
                    {previewInsights.firstSection.body}
                </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-accent bg-accent-subtle/50 px-5 py-5 text-sm leading-7 text-text-secondary">
                {previewInsights.highlight}
            </blockquote>

            <div className="mt-8">
                <h2 className="text-xl font-semibold leading-8 text-text-primary">
                    {previewInsights.secondSection.heading}
                </h2>

                <p className="mt-3 text-base leading-8 text-text-secondary">
                    {previewInsights.secondSection.body}
                </p>
            </div>

            {categories.length > 0 && (
                <ul
                    aria-label="記事のカテゴリ"
                    className="mt-10 flex flex-wrap gap-2 border-t border-border-default pt-6"
                >
                    {categories.map((category) => (
                        <li
                            key={category}
                            className="rounded-md bg-bg-subtle px-3 py-1.5 text-xs text-text-muted"
                        >
                            # {category}
                        </li>
                    ))}
                </ul>
            )}

            <p className="mt-5 text-xs leading-5 text-text-muted">
                要点生成機能は今後実装予定です。現在は画面構成を確認するための表示例です。
            </p>
        </section>
    );
}
