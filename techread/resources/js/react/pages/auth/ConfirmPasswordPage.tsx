import { useState, type SubmitEventHandler } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import { useConfirmPasswordMutation } from "../../features/auth/hooks/useConfirmPasswordMutation";
import { resolveConfirmPasswordError } from "../../features/auth/resolveAuthError";
import PasswordField from "../../features/auth/components/PasswordField";
import AuthSubmitButton from "../../features/auth/components/AuthSubmitButton";

/**
 * 重要操作を続行する前に、ログインユーザーのパスワードを確認する。
 */
export default function ConfirmPasswordPage() {
    const confirmPasswordMutation = useConfirmPasswordMutation();
    const [password, setPassword] = useState("");

    const {
        generalError,
        getFieldError,
        clearFieldError,
        clearGeneralError,
        clearFeedback,
        showValidationErrors,
        showGeneralError,
    } = useAuthFormFeedback();

    const passwordError = getFieldError("password");

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        clearFeedback();

        try {
            const response = await confirmPasswordMutation.mutateAsync({ password });

            window.location.assign(response.redirect_to);
        } catch (error: unknown) {
            const resolvedError = resolveConfirmPasswordError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }

            showGeneralError(resolvedError.message);
        }
    };

    return (
        <AuthLayout title="パスワード確認" description="安全のため、パスワードをもう一度入力してください。">
            <form onSubmit={handleSubmit} className="space-y-6">
                {generalError && (
                    <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">
                        {generalError}
                    </p>
                )}

                <PasswordField
                    id="confirm-password"
                    name="password"
                    label="パスワード"
                    value={password}
                    onChange={(value) => {
                        setPassword(value);
                        clearFieldError("password");
                        clearGeneralError();
                    }}
                    autoComplete="current-password"
                    error={passwordError}
                    disabled={confirmPasswordMutation.isPending}
                    autoFocus
                />

                <AuthSubmitButton
                    isPending={confirmPasswordMutation.isPending}
                    label="パスワードを確認"
                    pendingLabel="確認中..."
                />

                <p className="text-center text-sm leading-6">
                    <Link to="/articles" className="text-brand-accent hover:underline">
                        記事一覧へ戻る
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}
