import type { ReactNode } from "react";

type EmptyStateProps = {
    title: string;
    description: string;
    icon?: ReactNode;
    action?: ReactNode;
};

/** データや検索結果が0件の場合に、理由と次の行動を表示する。 */
export default function EmptyState({ title, description, icon, action }: EmptyStateProps) {
    return (
        <section className="px-6 py-20 text-center">
            {icon && <div className="mx-auto flex justify-center text-text-muted">{icon}</div>}
            <h2 className={["text-lg font-semibold text-text-primary", icon ? "mt-4" : ""].join(" ")}>
                {title}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-muted">
                {description}
            </p>
            {action && <div className="mt-6">{action}</div>}
        </section>
    );
}
