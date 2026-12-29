import { Bookmark, Calendar } from "lucide-react";
import { DECISION_STATUS_PRESENTATIONS } from "../decisionStatusPresentation";

export type ProductPreviewData = {
    title: string;
    summary: string;
    source: string;
    category: string;
    publishedAt: string;
    publishedAtIso: string;
};

type ProductPreviewProps = {
    data: ProductPreviewData;
};

/**
 * CuraStackの記事確認・判断画面を静的に表現する。
 */
export default function ProductPreview({ data }: ProductPreviewProps) {
    return (
        <article
            aria-label="CuraStackの記事判断画面のプレビュー"
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-floating"
        >
            <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-brand-accent" />
                        <span className="text-sm font-medium text-brand-primary">
                            CuraStack
                        </span>
                    </div>

                    <Bookmark aria-hidden="true" className="h-5 w-5 text-slate-400" />
                </div>
            </div>

            <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="rounded-full bg-slate-100 px-3 py-1">
                        {data.source}
                    </span>
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
                        {data.category}
                    </span>
                </div>

                <h2 className="mt-5 text-xl font-semibold leading-8 text-brand-primary">
                    {data.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    {data.summary}
                </p>

                <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                    <Calendar aria-hidden="true" className="h-4 w-4" />
                    <time dateTime={data.publishedAtIso}>
                        {data.publishedAt}
                    </time>
                </p>
            </div>

            <section
                aria-labelledby="preview-decision-heading"
                className="border-t border-slate-200 bg-slate-50 p-5 sm:p-6"
            >
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 id="preview-decision-heading" className="text-base font-semibold text-brand-primary">
                        この記事をどう扱いますか？
                    </h3>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                        採用を選択
                    </span>
                </div>

                <div aria-label="判断ステータスの表示例" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {DECISION_STATUS_PRESENTATIONS.map((option) => (
                        <span
                            key={option.label}
                            className={[
                                "inline-flex min-h-10 items-center justify-center rounded-lg border px-3 text-sm font-medium",
                                option.className,
                            ].join(" ")}
                        >
                            {option.label}
                        </span>
                    ))}
                </div>

                <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
                    <p className="text-xs font-medium text-slate-500">メモ</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        認証設計を見直すときに再確認する。
                    </p>
                </div>
            </section>
        </article>
    )
}
