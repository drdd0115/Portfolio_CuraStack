import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import BottomNavigation from "./BottomNavigation";
import Sidebar from "./Sidebar";

type AppLayoutProps = {
    children: ReactNode;
};

/**
 * 認証後のReact画面で共通利用するレイアウト。
 *
 * DesktopではSidebar、MobileではHeaderとBottom Navigationを表示する。
 */
export default function AppLayout({ children }: AppLayoutProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // アプリ画面ではページ全体を固定し、mainの内側だけをスクロールさせる。
    useEffect(() => {
        const root = document.documentElement;
        const previousOverflow = root.style.overflowY;

        root.style.overflowY = "hidden";

        return () => {
            root.style.overflowY = previousOverflow;
        };
    }, []);

    useEffect(() => {
        if (!isMobileMenuOpen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event: KeyboardEvent): void => {
            if (event.key === "Escape") {
                setIsMobileMenuOpen(false);
            }
        };

        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMobileMenuOpen]);

    return (
        <div className="flex h-dvh overflow-hidden bg-bg-canvas text-text-primary">
            <Sidebar
                isMobileMenuOpen={isMobileMenuOpen}
                onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex h-14 shrink-0 items-center border-b border-border-default bg-bg-surface px-4 md:hidden">
                    <Link
                        to="/articles"
                        aria-label="CuraStackの記事一覧へ"
                        className="rounded-sm text-text-primary"
                    >
                        <BrandLogo className="text-xl" />
                    </Link>
                </header>

                <main className="min-h-0 flex-1 overflow-y-auto pb-[calc(var(--mobile-bottom-navigation-height)+1rem+env(safe-area-inset-bottom))] md:pb-0">
                    {children}
                </main>
            </div>

            <BottomNavigation
                isMoreOpen={isMobileMenuOpen}
                onOpenMore={() => setIsMobileMenuOpen(true)}
            />
        </div>
    );
}
