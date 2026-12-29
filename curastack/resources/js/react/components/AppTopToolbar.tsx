import type { ReactNode } from "react";

type Props = { search: ReactNode; actions?: ReactNode };

export default function AppTopToolbar({ search, actions }: Props) {
    return (
        <div className="flex min-h-16 items-center gap-4 border-b border-border-default bg-bg-surface px-4 py-3 md:px-6 md:py-0">
            <div className="min-w-0 flex-1">{search}</div>
            {actions && <div className="flex shrink-0 items-center gap-3">{actions}</div>}
        </div>
    );
}
