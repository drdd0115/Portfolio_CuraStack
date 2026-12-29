import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductPreview, { type ProductPreviewData } from "./ProductPreview";

const previewArticle: ProductPreviewData = {
    title: "LaravelとReactで考える、保守しやすい認証設計",
    summary:
        "認証処理と画面表示の責務を分け、変更に強いアプリケーション構成を整理します。",
    source: "Zenn",
    category: "Laravel / React",
    publishedAt: "2026年9月12日",
    publishedAtIso: "2026-09-12",
};

/**
 * CuraStackの価値と主要な導線を最初に伝える。
 */
export default function HeroSection() {
    return (
        <section
            aria-labelledby="hero-heading"
            className="relative overflow-hidden bg-bg-canvas px-4 py-16 md:px-6 md:py-24 lg:py-28"
        >
            <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="mb-4 text-sm font-semibold text-accent">
                        技術情報 × パーソナルナレッジワークスペース
                    </p>

                    <h1
                        id="hero-heading"
                        className="text-[42px] font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-[64px] lg:leading-[69px]"
                    >
                        情報を、
                        <span className="text-accent">判断</span>
                        に変える。
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-text-muted md:text-lg">
                        <span className="block">
                            技術記事を集めるだけで終わらせない。
                        </span>
                        <span className="block">
                            必要かを判断し、次に使える知識として蓄積する。
                        </span>
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/register"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-action-primary px-6 text-base font-medium text-white transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        >
                            CuraStackをはじめる
                            <ArrowRight aria-hidden="true" className="h-5 w-5" />
                        </Link>

                        <a
                            href="#product-flow"
                            className="inline-flex h-12 items-center justify-center rounded-lg border border-border-strong bg-bg-surface px-6 text-base font-medium text-text-primary transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        >
                            判断フローを見る
                        </a>
                    </div>
                </div>

                <div className="relative">
                    <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-accent-subtle blur-3xl" />
                    <div className="relative">
                        <ProductPreview data={previewArticle} />
                    </div>
                </div>
            </div>
        </section>
    );
}
