import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

type PasswordFieldProps = {
    id: string;
    name: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    autoComplete: "current-password" | "new-password";
    error?: string;
    helperText?: string;
    disabled?: boolean;
    autoFocus?: boolean;
    maxLength?: number;
};

/**
 * 認証画面のパスワード入力・表示切替・エラー表示をまとめる。
 */
export default function PasswordField({
    id,
    name,
    label,
    value,
    onChange,
    autoComplete,
    error,
    helperText,
    disabled = false,
    autoFocus = false,
    maxLength = 20,
}: PasswordFieldProps) {
    const [isVisible, setIsVisible] = useState(false);
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;
    const describedBy = [
        helperText ? helperId : undefined,
        error ? errorId : undefined,
    ].filter(Boolean).join(" ") || undefined;

    return (
        <div>
            <label htmlFor={id} className="mb-2 block text-sm font-medium text-brand-primary">
                {label}
            </label>

            <div className="relative">
                <input
                    id={id}
                    name={name}
                    type={isVisible ? "text" : "password"}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    required
                    maxLength={maxLength}
                    autoComplete={autoComplete}
                    autoFocus={autoFocus}
                    disabled={disabled}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    placeholder="••••••••"
                    className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 pr-12 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-accent disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                />

                <button
                    type="button"
                    onClick={() => setIsVisible((current) => !current)}
                    disabled={disabled}
                    aria-controls={id}
                    aria-pressed={isVisible}
                    aria-label={isVisible ? `${label}を非表示にする` : `${label}を表示する`}
                    className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center rounded-r-lg text-slate-500 transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isVisible
                        ? <EyeOff aria-hidden="true" className="h-5 w-5" />
                        : <Eye aria-hidden="true" className="h-5 w-5" />}
                </button>
            </div>

            {helperText && (
                <p id={helperId} className="mt-2 text-sm leading-6 text-slate-500">
                    {helperText}
                </p>
            )}

            {error && (
                <p id={errorId} role="alert" className="mt-2 text-sm leading-6 text-rose-700">
                    {error}
                </p>
            )}
        </div>
    );
}