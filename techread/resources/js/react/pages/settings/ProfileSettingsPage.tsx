import { useState, type SubmitEventHandler } from "react";
import { useAuthFormFeedback } from "../../features/auth/hooks/useAuthFormFeedback";
import { resolveProfileUpdateError } from "../../features/auth/resolveAuthError";
import SettingsLayout from "../../features/settings/components/SettingsLayout";
import { useAuthenticatedUserQuery } from "../../features/settings/hooks/useAuthenticatedUserQuery";
import { useUpdateProfileMutation } from "../../features/settings/hooks/useUpdateProfileMutation";
import type { AuthenticatedUser } from "../../services/settingsApi";
import SettingsFormSkeleton from "../../features/settings/components/SettingsFormSkeleton";
import PageErrorState from "../../components/states/PageErrorState";

const PROFILE_ERROR_IDS = {
    name: "profile-name-error",
    email: "profile-email-error",
} as const;

type ProfileFormProps = {
    user: AuthenticatedUser;
};

/**
 * 取得済みのログインユーザー情報を初期値としてプロフィールを更新する。
 */
function ProfileForm({ user }: ProfileFormProps) {
    const updateProfileMutation = useUpdateProfileMutation();

    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const hasChanges = name !== user.name || email !== user.email;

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

    const nameError = getFieldError("name");
    const emailError = getFieldError("email");

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        clearFeedback();

        try {
            await updateProfileMutation.mutateAsync({name, email});
            showSuccessMessage("プロフィールを更新しました。");

        } catch (error: unknown) {
            const resolvedError = resolveProfileUpdateError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }

            showGeneralError(resolvedError.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} aria-busy={updateProfileMutation.isPending} className="space-y-6">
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
                    ユーザー名
                </span>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError("name");
                        clearGeneralError();
                        clearSuccessMessage();
                    }}
                    disabled={updateProfileMutation.isPending}
                    required
                    maxLength={255}
                    autoComplete="name"
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? PROFILE_ERROR_IDS.name : undefined}
                    className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                />

                {nameError && (
                    <p
                        id={PROFILE_ERROR_IDS.name}
                        role="alert"
                        className="mt-2 text-sm leading-6 text-rose-700"
                    >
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
                    onChange={(event) => {
                        setEmail(event.target.value);
                        clearFieldError("email");
                        clearGeneralError();
                        clearSuccessMessage();
                    }}
                    disabled={updateProfileMutation.isPending}
                    required
                    maxLength={150}
                    autoComplete="email"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? PROFILE_ERROR_IDS.email : undefined}
                    className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                />

                {emailError && (
                    <p
                        id={PROFILE_ERROR_IDS.email}
                        role="alert"
                        className="mt-2 text-sm leading-6 text-rose-700"
                    >
                        {emailError}
                    </p>
                )}
            </label>

            <button
                type="submit"
                disabled={!hasChanges || updateProfileMutation.isPending}
                aria-busy={updateProfileMutation.isPending}
                className="h-12 rounded-lg bg-brand-primary px-6 text-base font-medium text-white transition-colors hover:bg-brand-primary-hover active:bg-brand-primary-pressed disabled:cursor-not-allowed disabled:opacity-50"
            >
                {updateProfileMutation.isPending ? "保存しています..." : hasChanges ? "変更を保存" : "保存済み"}
            </button>
        </form>
    );
}

/**
 * プロフィール設定画面を表示する。
 */
export default function ProfileSettingsPage() {
    const userQuery = useAuthenticatedUserQuery();

    if (userQuery.isPending) {
        return (
            <SettingsLayout title="プロフィール" description="CuraStackで使用する基本情報を変更します。">
                <SettingsFormSkeleton />
            </SettingsLayout>
        );
    }

    if (userQuery.isError) {
        return (
            <SettingsLayout title="プロフィール" description="CuraStackで使用する基本情報を変更します。">
                <PageErrorState
                    title="プロフィールを取得できませんでした"
                    description="通信状況を確認して、もう一度お試しください。"
                    onRetry={() => { void userQuery.refetch(); }}
                    headingLevel="h3"
                />
            </SettingsLayout>
        );
    }

    return (
        <SettingsLayout title="プロフィール" description="CuraStackで使用する基本情報を変更します。">
            <ProfileForm user={userQuery.data} />
        </SettingsLayout>
    );
}
