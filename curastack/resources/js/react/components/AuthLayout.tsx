import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

type AuthLayoutProps = {
    title: string;
    description?: string;
    children: ReactNode;
};

/**
 * ログインや新規登録で共通利用する認証画面レイアウト。
 */
export default function AuthLayout({ title, description, children }: AuthLayoutProps) {
    return (
        <main className="min-h-dvh bg-bg-canvas px-4 py-6 md:px-6 md:py-10">
            <section className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-[800px] flex-col rounded-xl border border-border-default bg-bg-surface px-6 py-10 shadow-sm md:px-16">
                <header className="text-center">
                    <Link to="/" aria-label="CuraStackのトップページへ" className="inline-flex rounded-sm text-text-primary focus-visible:ring-2 focus-visible:ring-accent">
                        <BrandLogo className="text-2xl" />
                    </Link>
                </header>
                <div className="mx-auto mt-12 w-full max-w-[400px]">
                    <p className="text-center text-[11px] font-bold tracking-[0.18em] text-accent">ACCOUNT</p>
                    <h1 id="auth-page-title" className="mt-3 text-center text-2xl font-semibold text-text-primary">{title}</h1>
                    {description && <p className="mt-3 text-center text-sm leading-6 text-text-muted">{description}</p>}
                    <div className="mt-8">{children}</div>
                </div>
                <p className="mt-auto pt-12 text-center text-xs text-text-muted">見つける。決める。活かす。</p>
            </section>
        </main>
    );
}
