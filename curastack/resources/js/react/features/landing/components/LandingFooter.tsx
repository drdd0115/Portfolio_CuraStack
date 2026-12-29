import BrandLogo from "../../../components/BrandLogo";

/**
 * 公開Landingの末尾にBrand情報を表示する。
 */
export default function LandingFooter() {
    return (
        <footer className="border-t border-slate-200 bg-white px-4 py-8 md:px-6">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <BrandLogo className="text-lg text-brand-primary" />
                <p className="text-sm text-slate-500">
                    情報を、判断に変える。
                </p>
            </div>
        </footer>
    );
}