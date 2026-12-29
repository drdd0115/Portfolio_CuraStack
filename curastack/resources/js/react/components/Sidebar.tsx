import { LogOut, Settings, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLogoutMutation } from "../features/auth/hooks/useLogoutMutation";
import { resolveLogoutError } from "../features/auth/resolveAuthError";
import {
    decisionNavigation,
    isNavigationItemActive,
    workspaceNavigation,
    type AppNavigationItem,
} from "../features/navigation/appNavigation";
import BrandLogo from "./BrandLogo";
import ScreenErrorAlert from "./ScreenErrorAlert";

const desktopNavigationGroups = [
    {
        id: "workspace",
        label: "WORKSPACE",
        items: workspaceNavigation,
    },
    {
        id: "decisions",
        label: "DECISIONS",
        items: decisionNavigation,
    },
] as const;

const FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
].join(",");

type SidebarProps = {
    isMobileMenuOpen: boolean;
    onCloseMobileMenu: () => void;
};

type NavigationGroupProps = {
    id: string;
    label: string;
    items: readonly AppNavigationItem[];
    pathname: string;
    search: string;
    onNavigate: () => void;
};

function NavigationGroup({
    id,
    label,
    items,
    pathname,
    search,
    onNavigate,
}: NavigationGroupProps) {
    const titleId = `${id}-navigation-title`;

    return (
        <section aria-labelledby={titleId}>
            <h2
                id={titleId}
                className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400"
            >
                {label}
            </h2>

            <ul className="mt-2 space-y-1">
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = isNavigationItemActive(
                        item,
                        pathname,
                        search,
                    );

                    return (
                        <li key={item.id}>
                            <Link
                                to={item.href}
                                onClick={onNavigate}
                                aria-current={
                                    isActive ? "page" : undefined
                                }
                                className={[
                                    "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-indigo-50 text-brand-accent"
                                        : "text-slate-600 hover:bg-slate-100 hover:text-brand-primary",
                                ].join(" ")}
                            >
                                <Icon
                                    aria-hidden="true"
                                    className="h-5 w-5 shrink-0"
                                />

                                <span className="min-w-0 flex-1">
                                    {item.label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

/**
 * Desktop SidebarとMobile「その他」Drawerを表示する。
 */
export default function Sidebar({ isMobileMenuOpen, onCloseMobileMenu }: SidebarProps) {
    const location = useLocation();
    const logoutMutation = useLogoutMutation();
    const [logoutError, setLogoutError] = useState<string | null>(null);

    const drawerRef = useRef<HTMLElement>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!isMobileMenuOpen) {
            return;
        }

        const drawer = drawerRef.current;

        if (!drawer) {
            return;
        }

        returnFocusRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;

        const getFocusableElements = (): HTMLElement[] =>
            Array.from(
                drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
            );

        const frameId = window.requestAnimationFrame(() => {
            getFocusableElements()[0]?.focus();
        });

        const handleKeyDown = (event: KeyboardEvent): void => {
            if (event.key !== "Tab") {
                return;
            }

            const focusableElements = getFocusableElements();
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (!firstElement || !lastElement) {
                return;
            }

            if (
                event.shiftKey
                && document.activeElement === firstElement
            ) {
                event.preventDefault();
                lastElement.focus();
                return;
            }

            if (
                !event.shiftKey
                && document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        drawer.addEventListener("keydown", handleKeyDown);

        return () => {
            window.cancelAnimationFrame(frameId);
            drawer.removeEventListener("keydown", handleKeyDown);
            returnFocusRef.current?.focus();
        };
    }, [isMobileMenuOpen]);

    const isSettingsActive =
        location.pathname.startsWith("/settings");

    const handleLogout = (): void => {
        setLogoutError(null);

        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                window.location.assign("/login");
            },
            onError: (error: unknown) => {
                setLogoutError(resolveLogoutError(error));
            },
        });
    };

    return (
        <>
            {logoutError && (
                <ScreenErrorAlert
                    id="logout-error"
                    message={logoutError}
                />
            )}

            {isMobileMenuOpen && (
                <button
                    type="button"
                    aria-label="メニューを閉じる"
                    className="fixed inset-0 z-40 bg-slate-950/35 md:hidden"
                    onClick={onCloseMobileMenu}
                />
            )}

            <aside
                ref={drawerRef}
                id="app-sidebar"
                role={isMobileMenuOpen ? "dialog" : undefined}
                aria-modal={isMobileMenuOpen ? "true" : undefined}
                aria-label="アプリケーションナビゲーション"
                className={[
                    "fixed inset-y-0 left-0 z-50 flex w-72 max-w-[calc(100vw-2rem)] shrink-0 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-200 motion-reduce:transition-none",
                    "md:static md:w-[195px] md:max-w-none md:translate-x-0 md:visible md:shadow-none lg:w-56",
                    isMobileMenuOpen
                        ? "visible translate-x-0"
                        : "invisible -translate-x-full",
                ].join(" ")}
            >
                <div className="flex min-h-16 items-center justify-between border-b border-slate-200 px-5">
                    <Link
                        to="/articles"
                        onClick={onCloseMobileMenu}
                        aria-label="CuraStackの記事一覧へ"
                        className="rounded-sm text-brand-primary"
                    >
                        <BrandLogo className="text-xl" />
                    </Link>

                    <button
                        type="button"
                        onClick={onCloseMobileMenu}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-brand-primary md:hidden"
                        aria-label="メニューを閉じる"
                    >
                        <X
                            aria-hidden="true"
                            className="h-5 w-5"
                        />
                    </button>
                </div>

                <nav
                    aria-label="メインナビゲーション"
                    className="flex-1 overflow-y-auto px-3 py-5"
                >
                    {/* DesktopではNavigation全体を表示する */}
                    <div className="hidden space-y-6 md:block">
                        {desktopNavigationGroups.map((group) => (
                            <NavigationGroup
                                key={group.id}
                                id={group.id}
                                label={group.label}
                                items={group.items}
                                pathname={location.pathname}
                                search={location.search}
                                onNavigate={onCloseMobileMenu}
                            />
                        ))}
                    </div>

                    {/* Mobileの「その他」ではDecision Shortcutだけを表示する */}
                    <div className="md:hidden">
                        <NavigationGroup
                            id="mobile-decisions"
                            label="DECISIONS"
                            items={decisionNavigation}
                            pathname={location.pathname}
                            search={location.search}
                            onNavigate={onCloseMobileMenu}
                        />
                    </div>
                </nav>

                <div className="border-t border-slate-200 p-3">
                    <Link
                        to="/settings/profile"
                        onClick={onCloseMobileMenu}
                        aria-current={
                            isSettingsActive ? "page" : undefined
                        }
                        className={[
                            "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                            isSettingsActive
                                ? "bg-indigo-50 text-brand-accent"
                                : "text-slate-600 hover:bg-slate-100 hover:text-brand-primary",
                        ].join(" ")}
                    >
                        <Settings
                            aria-hidden="true"
                            className="h-5 w-5"
                        />
                        <span>設定</span>
                    </Link>

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={logoutMutation.isPending}
                        aria-busy={logoutMutation.isPending}
                        aria-describedby={
                            logoutError ? "logout-error" : undefined
                        }
                        className="mt-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <LogOut
                            aria-hidden="true"
                            className="h-5 w-5"
                        />

                        <span>
                            {logoutMutation.isPending
                                ? "ログアウト中..."
                                : "ログアウト"}
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
}
