import { Link } from "react-router-dom";
import BrandLogo from "../../../components/BrandLogo";

/**
 * 未認証ユーザー向けの公開Navigationを表示する。
 */
export default function PublicHeader() {
    return (
        <header className="sticky top-0 z-50 border-b border-border-default bg-bg-surface">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 md:px-6">
                <Link
                    to="/"
                    aria-label="CuraStackのトップページへ"
                    className="rounded-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                    <BrandLogo className="text-xl md:text-2xl" />
                </Link>

                <nav
                    aria-label="公開ページのナビゲーション"
                    className="flex items-center gap-2 sm:gap-4"
                >
                    <Link
                        to="/login"
                        className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-lg px-3 text-sm font-medium text-text-primary transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:px-4 sm:text-base"
                    >
                        ログイン
                    </Link>

                    <Link
                        to="/register"
                        className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-lg bg-action-primary px-4 text-sm font-medium text-white transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:px-5 sm:text-base"
                    >
                        新規登録
                    </Link>
                </nav>
            </div>
        </header>
    )
}
