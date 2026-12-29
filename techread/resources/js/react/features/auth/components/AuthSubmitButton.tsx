import { LoaderCircle } from "lucide-react";

type AuthSubmitButtonProps = {
    isPending: boolean;
    label: string;
    pendingLabel: string;
};

/**
 * 認証フォームの送信中表示と二重送信防止を共通化する。
 */
export default function AuthSubmitButton({
    isPending,
    label,
    pendingLabel,
}: AuthSubmitButtonProps) {
    return (
        <button
            type="submit"
            disabled={isPending}
            aria-busy={isPending}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover active:bg-brand-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {isPending && (
                <LoaderCircle
                    aria-hidden="true"
                    className="h-5 w-5 animate-spin motion-reduce:animate-none"
                />
            )}
            <span>{isPending ? pendingLabel : label}</span>
        </button>
    );
}