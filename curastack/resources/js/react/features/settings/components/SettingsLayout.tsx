import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

type SettingsLayoutProps = {
    title: string;
    description: string;
    children: ReactNode;
};

const settingsNavigation = [
    { label: "プロフィール", path: "/settings/profile" },
    { label: "パスワード", path: "/settings/security" },
    { label: "興味カテゴリ", path: "/settings/interests" },
    { label: "アカウント", path: "/settings/account" },
] as const;

/** 設定画面で共通利用する見出し、Navigation、Content Surfaceを表示する。 */
export default function SettingsLayout({
    title,
    description,
    children,
}: SettingsLayoutProps) {
    const location = useLocation();

    return (
        <div className="min-h-full w-full bg-bg-surface">
            <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
                <header className="border-b border-border-default pb-8">
                    <p className="text-[11px] font-bold tracking-[0.18em] text-accent">SETTINGS</p>
                    <h1 className="mt-3 text-3xl font-semibold text-text-primary">設定</h1>
                    <p className="mt-2 text-sm leading-6 text-text-muted">プロフィールや表示する情報を管理します。</p>
                </header>
                <div className="grid md:grid-cols-[176px_minmax(0,720px)]">
                    <nav aria-label="設定メニュー" className="border-b border-border-default py-6 md:border-b-0 md:border-r md:pr-5">
                        <ul className="flex gap-2 overflow-x-auto md:block md:space-y-1">
                            {settingsNavigation.map((item) => {
                                const isActive = location.pathname === item.path;
                                return (
                                    <li key={item.path}>
                                        <Link to={item.path} aria-current={isActive ? "page" : undefined} className={["flex min-h-11 items-center whitespace-nowrap rounded-md px-3 text-sm font-medium", isActive ? "bg-accent-subtle text-accent" : "text-text-muted hover:bg-bg-subtle hover:text-text-primary"].join(" ")}>
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                    <section className="min-w-0 py-8 md:px-10">
                        <p className="text-[11px] font-bold tracking-[0.18em] text-accent">DISCOVER SETTINGS</p>
                        <h2 className="mt-3 text-2xl font-semibold text-text-primary">{title}</h2>
                        <p className="mt-2 text-sm leading-6 text-text-muted md:text-base">{description}</p>
                        <div className="mt-8 border-t border-border-default pt-7">{children}</div>
                    </section>
                </div>
            </div>
        </div>
    );
}
