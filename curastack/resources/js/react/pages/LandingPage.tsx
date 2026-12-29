import DecisionSystemSection from "../features/landing/components/DecisionSystemSection";
import FinalCtaSection from "../features/landing/components/FinalCtaSection";
import HeroSection from "../features/landing/components/HeroSection";
import LandingFooter from "../features/landing/components/LandingFooter";
import ProductFlowSection from "../features/landing/components/ProductFlowSection";
import PublicHeader from "../features/landing/components/PublicHeader";

/**
 * 未認証ユーザーへCuraStackの目的と利用方法を伝える公開ページ。
 */
export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <PublicHeader />

            <main>
                <HeroSection />
                <ProductFlowSection />
                <DecisionSystemSection />
                <FinalCtaSection />
            </main>

            <LandingFooter />
        </div>
    );
}