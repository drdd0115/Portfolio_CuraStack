import { Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
    decisionNavigation,
    isNavigationItemActive,
    mobilePrimaryNavigation,
} from "../features/navigation/appNavigation";

type BottomNavigationProps = {
    isMoreOpen: boolean;
    onOpenMore: () => void;
};

/**
 * モバイル画面下部に主要なナビゲーションを表示する。
 */
export default function BottomNavigation({ isMoreOpen, onOpenMore }: BottomNavigationProps) {
    const location = useLocation();

    const isMoreActive =
        isMoreOpen ||
        location.pathname.startsWith("/settings") ||
        decisionNavigation.some(
            (item) =>
                item.id !== "history" &&
                isNavigationItemActive(
                    item,
                    location.pathname,
                    location.search,
                ),
        );

    return (
        <nav
            aria-label="モバイル用メインナビゲーション"
            className="fixed inset-x-0 bottom-0 z-30 border-t border-border-default bg-bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        >
            <div className="mx-auto grid max-w-lg grid-cols-4">
                {mobilePrimaryNavigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = isNavigationItemActive(
                        item,
                        location.pathname,
                        location.search,
                    );

                    return (
                        <Link
                            key={item.id}
                            to={item.href}
                            aria-current={
                                isActive ? "page" : undefined
                            }
                            className={[
                                "flex min-h-[var(--mobile-bottom-navigation-height)] flex-col items-center justify-center gap-1 px-1 text-xs font-medium transition-colors",
                                isActive
                                    ? "text-accent"
                                    : "text-text-muted hover:text-text-primary"
                            ].join(" ")}
                        >
                            <Icon
                                aria-hidden="true"
                                className="h-5 w-5"
                            />

                            <span>
                                {item.mobileLabel ?? item.label}
                            </span>
                        </Link>
                    );
                })}

                <button
                    type="button"
                    onClick={onOpenMore}
                    aria-expanded={isMoreOpen}
                    aria-controls="app-sidebar"
                    className={[
                        "flex min-h-[var(--mobile-bottom-navigation-height)] flex-col items-center justify-center gap-1 px-1 text-xs font-medium transition-colors",
                        isMoreActive
                            ? "text-accent"
                            : "text-text-muted hover:text-text-primary",
                    ].join(" ")}
                >
                    <Menu
                        aria-hidden="true"
                        className="h-5 w-5"
                    />

                    <span>その他</span>
                </button>
            </div>
        </nav>
    );
}
