import { useState, type SubmitEventHandler } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { useResetPasswordMutation } from "../../features/auth/hooks/useResetPasswordMutation";
import { resolveResetPasswordError } from "../../features/auth/resolveAuthError";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import PasswordField from "../../features/auth/components/PasswordField";
import AuthSubmitButton from "../../features/auth/components/AuthSubmitButton";

/**
 * 再設定メールに含まれるトークンを使用して、パスワードを更新する画面。
 */
export default function ResetPasswordPage() {
    const { token = "" } = useParams<{ token: string }>();
    const [searchParams] = useSearchParams();
    const resetPasswordMutation = useResetPasswordMutation();

    // メールアドレスは本人確認に必要だが、再設定画面では変更できないURL由来の値として扱う
    const email = searchParams.get("email") ?? "";
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    const {
        generalError,
        successMessage,
        getFieldError,
        clearFieldError,
        clearGeneralError,
        clearFeedback,
        showValidationErrors,
        showGeneralError,
        showSuccessMessage,
    } = useAuthFormFeedback();

    const emailError = getFieldError("email");
    const passwordError = getFieldError("password");
    const passwordConfirmationError = getFieldError("password_confirmation");
    const tokenError = getFieldError("token");

    const linkError = tokenError ?? emailError;
    const screenError = generalError ?? linkError;

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();

        clearFeedback();

        if (token === "" || email === "") {
            showGeneralError("パスワード再設定リンクを確認できませんでした。再設定メールからもう一度アクセスしてください。");
            return;
        }

        try {
            const response = await resetPasswordMutation.mutateAsync({
                token,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });

            setPassword("");
            setPasswordConfirmation("");
            showSuccessMessage(response.message);
        } catch (error: unknown) {
            const resolvedError = resolveResetPasswordError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }
            showGeneralError(resolvedError.message);
        }
    };

    if (successMessage) {
        return (
            <AuthLayout title="パスワードを再設定しました。">
                <div className="space-y-6">
                    <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-700">
                        {successMessage}
                    </p>

                    <Link
                        to="/login"
                        className="flex h-12 w-full items-center justify-center rounded-lg bg-brand-primary px-5 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover active:bg-brand-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
                    >
                        ログイン画面へ
                    </Link>
                </div>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout title="パスワード再設定" description="新しいパスワードを入力してください。">
            <form onSubmit={handleSubmit} className="space-y-6">
                {screenError && (
                    <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">
                        {screenError}
                    </p>
                )}

                <PasswordField
                    id="reset-password"
                    name="password"
                    label="新しいパスワード"
                    value={password}
                    onChange={(value) => {
                        setPassword(value);
                        clearFieldError("password");
                        clearFieldError("password_confirmation");
                        clearGeneralError();
                    }}
                    autoComplete="new-password"
                    error={passwordError}
                    disabled={resetPasswordMutation.isPending}
                />

                <PasswordField
                    id="reset-password-confirmation"
                    name="password_confirmation"
                    label="新しいパスワード（確認）"
                    value={passwordConfirmation}
                    onChange={(value) => {
                        setPasswordConfirmation(value);
                        clearFieldError("password_confirmation");
                        clearGeneralError();
                    }}
                    autoComplete="new-password"
                    error={passwordConfirmationError}
                    disabled={resetPasswordMutation.isPending}
                />

                <AuthSubmitButton
                    isPending={resetPasswordMutation.isPending}
                    label="パスワードを再設定"
                    pendingLabel="再設定中..."
                />
            </form>
        </AuthLayout>
    );
}
