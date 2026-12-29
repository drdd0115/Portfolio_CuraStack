type BrandLogoProps = {
    className?: string;
};

/**
 * CuraStackのText Logoを表示する。
 */
export default function BrandLogo({ className }: BrandLogoProps) {
    return (
        <span
            className={[
                "inline-flex items-baseline font-semibold tracking-tight",
                className,
            ].filter(Boolean).join(" ")}
        >
            Cura<span className="text-brand-accent">Stack</span>
        </span>
    );
}