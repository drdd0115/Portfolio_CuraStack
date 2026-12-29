import { Archive, CircleCheckBig, Search } from "lucide-react";

const productSteps = [
    {
        number: "01",
        englishLabel: "Discover",
        title: "見つける",
        description: "QiitaやZennなどから技術記事を確認する。",
        icon: Search,
    },
    {
        number: "02",
        englishLabel: "Decide",
        title: "決める",
        description: "必要な情報かを採用・保留・却下で判断する。",
        icon: CircleCheckBig,
    },
    {
        number: "03",
        englishLabel: "Stock / Reuse",
        title: "活かす",
        description: "判断とメモを残し、必要なときに再利用する。",
        icon: Archive,
    },
] as const;

/**
 * CuraStackを利用する3段階の流れを説明する。
 */
export default function ProductFlowSection() {
    return (
        <section
            id="product-flow"
            aria-labelledby="product-flow-heading"
            className="scroll-mt-24 px-4 py-20 md:px-6 md:py-24"
        >
            <div className="mx-auto max-w-[1200px]">
                <div className="max-w-2xl">
                    <p className="text-sm font-semibold text-accent">
                        Product Flow
                    </p>
                    <h2
                        id="product-flow-heading"
                        className="mt-3 text-3xl font-semibold leading-tight text-text-primary md:text-4xl"
                    >
                        見つける。決める。活かす。
                    </h2>
                    <p className="mt-4 text-base leading-8 text-text-muted">
                        情報を保存するだけでなく、その価値を判断し、
                        次に使える知識へ変えていきます。
                    </p>
                </div>

                <ol className="mt-12 grid gap-6 md:grid-cols-3">
                    {productSteps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <li key={step.number} className="border-t border-border-default pt-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-accent">
                                        {step.number}
                                    </span>
                                    <Icon aria-hidden="true" className="h-6 w-6 text-text-primary" />
                                </div>
                                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-text-muted">
                                    {step.englishLabel}
                                </p>
                                <h3 className="mt-2 text-2xl font-semibold text-text-primary">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-base leading-7 text-text-muted">
                                    {step.description}
                                </p>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    )
}
