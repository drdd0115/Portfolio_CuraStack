import { useState, type SubmitEventHandler } from "react";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import { resolvePasswordUpdateError } from "../../features/auth/resolveAuthError";
import SettingsLayout from "../../features/settings/components/SettingsLayout";
import { useUpdatePasswordMutation } from "../../features/settings/hooks/useUpdatePasswordMutation";
import PasswordField from "../../features/auth/components/PasswordField";

/**
 * パスワード変更画面を表示する。
 */
export default function SecuritySettingsPage() {
    const updatePasswordMutation = useUpdatePasswordMutation();

    const [currentPassword, setCurrentPassword] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");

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

    const currentPasswordError = getFieldError("current_password");
    const passwordError = getFieldError("password");
    const passwordConfirmationError = getFieldError("password_confirmation");

    const clearMessages = (): void => {
        clearGeneralError();
        clearSuccessMessage();
    };

    const clearPasswordInputs = (): void => {
        setCurrentPassword("");
        setPassword("");
        setPasswordConfirmation("");
    };

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        clearFeedback();

        try {
            await updatePasswordMutation.mutateAsync({
                current_password: currentPassword,
                password,
                password_confirmation: passwordConfirmation,
            });

            clearPasswordInputs();
            showSuccessMessage("パスワードを更新しました。");
        } catch (error: unknown) {
            clearPasswordInputs();

            const resolvedError = resolvePasswordUpdateError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }

            showGeneralError(resolvedError.message);
        }
    };

    return (
        <SettingsLayout
            title="パスワード"
            description="アカウントのパスワードを変更します。"
        >
            <form onSubmit={handleSubmit} aria-busy={updatePasswordMutation.isPending} className="space-y-6">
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

                <PasswordField
                    id="current-password"
                    name="current_password"
                    label="現在のパスワード"
                    value={currentPassword}
                    onChange={(value) => {
                        setCurrentPassword(value);
                        clearFieldError("current_password");
                        clearMessages();
                    }}
                    autoComplete="current-password"
                    error={currentPasswordError}
                    disabled={updatePasswordMutation.isPending}
                />

                <PasswordField
                    id="new-password"
                    name="password"
                    label="新しいパスワード"
                    value={password}
                    onChange={(value) => {
                        setPassword(value);
                        clearFieldError("password");
                        clearFieldError("password_confirmation");
                        clearMessages();
                    }}
                    autoComplete="new-password"
                    error={passwordError}
                    disabled={updatePasswordMutation.isPending}
                />

                <PasswordField
                    id="new-password-confirmation"
                    name="password_confirmation"
                    label="新しいパスワード（確認）"
                    value={passwordConfirmation}
                    onChange={(value) => {
                        setPasswordConfirmation(value);
                        clearFieldError("password_confirmation");
                        clearMessages();
                    }}
                    autoComplete="new-password"
                    error={passwordConfirmationError}
                    disabled={updatePasswordMutation.isPending}
                />

                <button type="submit" disabled={updatePasswordMutation.isPending}
                    className="h-12 rounded-lg bg-brand-primary px-6 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover active:bg-brand-primary-pressed disabled:cursor-not-allowed disabled:opacity-60">
                    {updatePasswordMutation.isPending ? "変更しています..." : "パスワードを変更"}
                </button>
            </form>
        </SettingsLayout>
    );
}
