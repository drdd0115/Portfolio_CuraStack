import { useState, type SubmitEventHandler } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { useLoginMutation } from "../../features/auth/hooks/useLoginMutation";
import { resolveAuthError } from "../../features/auth/resolveAuthError";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import AuthSubmitButton from "../../features/auth/components/AuthSubmitButton";
import PasswordField from "../../features/auth/components/PasswordField";

const LOGIN_ERROR_IDS = {
    email: "login-email-error",
} as const;

/**
 * メールアドレスとパスワードでログインする画面。
 *
 * 認証情報の不一致はcredentialsエラーとしてパスワード欄の下へ表示する。
 */
export default function LoginPage() {
    const loginMutation = useLoginMutation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);

    const {
        generalError,
        getFieldError,
        clearFieldError,
        clearGeneralError,
        clearFeedback,
        showValidationErrors,
        showGeneralError,
    } = useAuthFormFeedback();

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
        event.preventDefault();
        clearFeedback();

        try {
            await loginMutation.mutateAsync({
                email,
                password,
                remember,
            });

            window.location.assign("/articles");
        } catch (error: unknown) {
            const resolvedError = resolveAuthError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }

            showGeneralError(resolvedError.message);
        }
    };

    const emailError = getFieldError("email");
    const passwordError = getFieldError("password");
    const credentialsError = getFieldError("credentials");
    const displayedPasswordError = passwordError ?? credentialsError;

    return (
        <AuthLayout title="CuraStackにログイン" description="保存した判断やメモへ、いつでも戻れます。">
            <form onSubmit={handleSubmit} className="space-y-6">
                {generalError && (
                    <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                        {generalError}
                    </p>
                )}

                <div className="block">
                    <label
                        htmlFor="login-email"
                        className="mb-2 block text-sm font-medium text-brand-primary"
                    >
                        メールアドレス
                    </label>

                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(event) => {
                            setEmail(event.target.value);
                            clearFieldError("email");
                            clearFieldError("credentials");
                            clearGeneralError();
                        }}
                        required
                        maxLength={150}
                        autoComplete="email"
                        disabled={loginMutation.isPending}
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={
                            emailError ? LOGIN_ERROR_IDS.email : undefined
                        }
                        placeholder="your@email.com"
                        className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-accent disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                    />

                    {emailError && (
                        <p
                            id={LOGIN_ERROR_IDS.email}
                            role="alert"
                            className="mt-2 text-sm text-rose-700"
                        >
                            {emailError}
                        </p>
                    )}
                </div>

                <PasswordField
                    id="login-password"
                    name="password"
                    label="パスワード"
                    value={password}
                    onChange={(value) => {
                        setPassword(value);
                        clearFieldError("password");
                        clearFieldError("credentials");
                        clearGeneralError();
                    }}
                    autoComplete="current-password"
                    error={displayedPasswordError}
                    disabled={loginMutation.isPending}
                />

                <label className="flex items-center gap-3 text-sm text-slate-600">
                    <input
                        type="checkbox"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                        disabled={loginMutation.isPending}
                        className="h-4 w-4 rounded border-slate-300 text-brand-accent disabled:cursor-not-allowed disabled:opacity-60"
                    />
                    ログイン状態を保持する
                </label>

                <AuthSubmitButton
                    isPending={loginMutation.isPending}
                    label="ログイン"
                    pendingLabel="ログイン中..."
                />

                <div className="space-y-4 pt-1 text-center text-sm leading-6">
                    <Link
                        to="/forgot-password"
                        className="inline-block text-brand-accent hover:underline"
                    >
                        パスワードを忘れた場合
                    </Link>

                    <p className="text-slate-600">
                        アカウントをお持ちでない方は
                        <Link
                            to="/register"
                            className="ml-1 text-brand-accent hover:underline"
                        >
                            新規登録
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
}
