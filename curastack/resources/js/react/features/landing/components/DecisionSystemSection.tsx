import { DECISION_STATUS_PRESENTATIONS } from "../decisionStatusPresentation";

/**
 * 記事を判断して整理するCuraStack固有の考え方を説明する。
 */
export default function DecisionSystemSection() {
    return (
        <section
            aria-labelledby="decision-system-heading"
            className="bg-brand-canvas px-4 py-20 md:px-6 md:py-24"
        >
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-3 lg:gap-16">
                <div>
                    <p className="text-sm font-semibold text-brand-accent">
                        Decision System
                    </p>
                    <h2
                        id="decision-system-heading"
                        className="mt-3 text-3xl font-semibold leading-tight text-brand-primary md:text-4xl"
                    >
                        情報の次の扱いを決める。
                    </h2>
                    <p className="mt-5 text-base leading-8 text-slate-600">
                        すべての記事を残すのではなく、自分にとって必要かを判断します。
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
                    {DECISION_STATUS_PRESENTATIONS.map((status) => (
                        <article
                            key={status.label}
                            className="rounded-xl border border-slate-200 bg-white p-6"
                        >
                            <span
                                className={[
                                    "inline-flex rounded-full border px-3 py-1 text-sm font-medium",
                                    status.className,
                                ].join(" ")}
                            >
                                {status.label}
                            </span>
                            <h3 className="mt-5 text-lg font-semibold text-brand-primary">
                                {status.description}
                            </h3>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}