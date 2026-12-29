import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Landingを読み終えたユーザーへ登録とログインの導線を提示する。
 */
export default function FinalCtaSection() {
    return (
        <section
            aria-labelledby="final-cta-heading"
            className="bg-brand-primary px-4 py-16 text-white md:px-6 md:py-20"
        >
            <div className="mx-auto max-w-3xl text-center">
                <h2 id="final-cta-heading" className="text-3xl font-semibold leading-tight md:text-4xl">
                    情報を集めるだけで終わらせない。
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-200">
                    技術情報を判断し、必要なときに活かせる知識へ。
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        to="/register"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-base font-medium text-brand-primary transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
                    >
                        CuraStackをはじめる
                        <ArrowRight aria-hidden="true" className="h-5 w-5" />
                    </Link>
                    <Link
                        to="/login"
                        className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-500 px-6 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
                    >
                        ログイン
                    </Link>
                </div>
            </div>
        </section>
    );
}