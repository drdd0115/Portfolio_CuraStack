import { useState, type SubmitEventHandler } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { useForgotPasswordMutation } from "../../features/auth/hooks/useForgotPasswordMutation";
import { resolveForgotPasswordError } from "../../features/auth/resolveAuthError";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import AuthSubmitButton from "../../features/auth/components/AuthSubmitButton";

const FORGOT_PASSWORD_ERROR_IDS = {
    email: "forgot-password-email-error",
} as const;

/**
 * パスワード再設定リンクの送信を申請する画面。
 *
 * 登録状況を推測されないよう、Laravelから返る共通結果だけを表示する。
 */
export default function ForgotPasswordPage() {
    const forgotPasswordMutation = useForgotPasswordMutation();

    const {
        generalError,
        successMessage,
        getFieldError,
        clearFieldError,
        clearGeneralError,
        clearSuccessMessage,
        clearFeedback,
        showValidationErrors,
        showGeneralError,
        showSuccessMessage,
    } = useAuthFormFeedback();

    const [email, setEmail] = useState("");
    const emailError = getFieldError("email");

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        clearFeedback();

        try {
            const response = await forgotPasswordMutation.mutateAsync({ email });
            showSuccessMessage(response.message);
        } catch (error: unknown) {
            const resolvedError = resolveForgotPasswordError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }

            showGeneralError(resolvedError.message);
        }
    };

    function handleEmailChange(value: string) {
        setEmail(value);
        clearFieldError("email");
        clearGeneralError();
        clearSuccessMessage();
    }

    return (
        <AuthLayout title="パスワード再設定" description="登録済みのメールアドレスを入力してください。">
            <form onSubmit={handleSubmit} className="space-y-6">
                {successMessage && (
                    <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-700">
                        {successMessage}
                    </p>
                )}

                {generalError && (
                    <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">
                        {generalError}
                    </p>
                )}

                <label className="block">
                    <span className="mb-2 block text-sm font-medium text-brand-primary">
                        メールアドレス
                    </span>

                    <input
                        type="email"
                        value={email}
                        onChange={(event) => handleEmailChange(event.target.value)}
                        required
                        maxLength={150}
                        autoComplete="email"
                        autoFocus
                        placeholder="your@email.com"
                        aria-invalid={Boolean(emailError)}
                        disabled={forgotPasswordMutation.isPending}
                        aria-describedby={emailError ? FORGOT_PASSWORD_ERROR_IDS.email : undefined}
                        className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-accent disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                    />

                    {emailError && (
                        <p
                            id={FORGOT_PASSWORD_ERROR_IDS.email}
                            role="alert"
                            className="mt-2 text-sm leading-6 text-rose-700"
                        >
                            {emailError}
                        </p>
                    )}
                </label>

                <AuthSubmitButton
                    isPending={forgotPasswordMutation.isPending}
                    label="再設定リンクを送信"
                    pendingLabel="送信中..."
                />

                <p className="text-center text-sm leading-6 text-slate-600">
                    ログイン画面に戻る場合は
                    <Link to="/login" className="ml-1 text-brand-accent hover:underline">
                        こちら
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
