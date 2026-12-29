import { useState, type SubmitEventHandler } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { useRegisterMutation } from "../../features/auth/hooks/useRegisterMutation";
import { resolveRegistrationError } from "../../features/auth/resolveAuthError";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import PasswordField from "../../features/auth/components/PasswordField";
import AuthSubmitButton from "../../features/auth/components/AuthSubmitButton";

const REGISTER_ERROR_IDS = {
    name: "register-name-error",
    email: "register-email-error"
} as const;

/**
 * ユーザー情報を登録し、登録後の記事一覧への遷移までを扱う画面。
 */
export default function RegisterPage() {
    const registerMutation = useRegisterMutation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    const {
        generalError,
        getFieldError,
        clearFieldError,
        clearGeneralError,
        clearFeedback,
        showValidationErrors,
        showGeneralError,
    } = useAuthFormFeedback();


    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        clearFeedback();

        try {
            await registerMutation.mutateAsync({
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });

            // 登録時にセッションとCSRFトークンが再生成されるため、
            // ページ全体を読み直して新しいトークンを取得する
            window.location.assign("/articles");
        } catch (error: unknown) {
            const resolveError = resolveRegistrationError(error);

            if (resolveError.type === "validation") {
                showValidationErrors(resolveError.errors);
                return;
            }

            showGeneralError(resolveError.message);
        }
    };

    const nameError = getFieldError("name");
    const emailError = getFieldError("email");
    const passwordError = getFieldError("password");
    const passwordConfirmationError = getFieldError("password_confirmation");

    return (
        <AuthLayout
            title="CuraStackをはじめる"
            description="技術情報を、自分の判断とともに残していきましょう。"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {generalError && (
                    <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                        {generalError}
                    </p>
                )}

                <label className="block">
                    <span className="mb-2 block text-sm font-medium text-brand-primary">
                        表示名
                    </span>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            clearFieldError("name");
                            clearGeneralError();
                        }}
                        required
                        maxLength={255}
                        autoComplete="name"
                        autoFocus
                        disabled={registerMutation.isPending}
                        aria-invalid={Boolean(nameError)}
                        aria-describedby={nameError ? REGISTER_ERROR_IDS.name : undefined}
                        className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-accent disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                    />
                    {nameError && (
                        <p
                            id={REGISTER_ERROR_IDS.name}
                            role="alert"
                            className="mt-2 text-sm text-rose-700">
                            {nameError}
                        </p>
                    )}
                </label>

                <label className="block">
                    <span className="mb-2 block text-sm font-medium text-brand-primary">
                        メールアドレス
                    </span>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError("email");
                            clearGeneralError();
                        }}
                        required
                        maxLength={150}
                        disabled={registerMutation.isPending}
                        autoComplete="email"
                        placeholder="your@email.com"
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? REGISTER_ERROR_IDS.email : undefined}
                        className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-accent disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                    />

                    {emailError && (
                        <p
                            id={REGISTER_ERROR_IDS.email}
                            role="alert"
                            className="mt-2 text-sm text-rose-700"
                        >
                            {emailError}
                        </p>
                    )}
                </label>

                <PasswordField
                    id="register-password"
                    name="password"
                    label="パスワード"
                    value={password}
                    onChange={(value) => {
                        setPassword(value);
                        clearFieldError("password");
                        clearFieldError("password_confirmation");
                        clearGeneralError();
                    }}
                    autoComplete="new-password"
                    error={passwordError}
                    disabled={registerMutation.isPending}
                />

                <PasswordField
                    id="register-password-confirmation"
                    name="password_confirmation"
                    label="パスワード（確認）"
                    value={passwordConfirmation}
                    onChange={(value) => {
                        setPasswordConfirmation(value);
                        clearFieldError("password_confirmation");
                        clearGeneralError();
                    }}
                    autoComplete="new-password"
                    error={passwordConfirmationError}
                    disabled={registerMutation.isPending}
                />

                <AuthSubmitButton
                    isPending={registerMutation.isPending}
                    label="アカウント作成"
                    pendingLabel="作成中..."
                />

                <p className="text-center text-sm leading-6 text-slate-600">
                    すでにアカウントをお持ちの方は
                    <Link to="/login" className="ml-1 text-brand-accent hover:underline">
                        ログイン
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
