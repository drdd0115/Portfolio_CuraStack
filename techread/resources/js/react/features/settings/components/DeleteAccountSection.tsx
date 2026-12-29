import { useRef, useState, type SubmitEventHandler } from "react";
import { useAuthFormFeedback } from "../../auth/hooks/useAuthFormFeedback";
import { resolveAccountDeleteError } from "../../auth/resolveAuthError";
import { useDeleteAccountMutation } from "../hooks/useDeleteAccountMutation";

const DELETE_ACCOUNT_IDS = {
    dialogTitle: "delete-account-dialog-title",
    dialogDescription: "delete-account-dialog-description",
    passwordError: "delete-account-password-error",
} as const;

/**
 * 現在のパスワードを確認してから、取り消せないアカウント削除を実行する。
 */
export default function DeleteAccountSection() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const deleteAccountMutation = useDeleteAccountMutation();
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

    /**
     * 削除確認ダイアログを開く。
     */
    const openDialog = (): void => {
        setPassword("");
        clearFeedback();
        dialogRef.current?.showModal();
    };

    /**
     * 通信中でなければ削除確認ダイアログを閉じる。
     */
    const closeDialog = (): void => {
        if (deleteAccountMutation.isPending) {
            return;
        }

        dialogRef.current?.close();
    };

    /**
     * アカウント削除をLaravelへ要求する。
     */
    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        clearFeedback();

        try {
            await deleteAccountMutation.mutateAsync({ password });

            // 削除後はセッションと画面状態を確実にリセットする
            window.location.assign("/login");
        } catch (error: unknown) {
            // エラー後もパスワードを画面上に保持しない
            setPassword("");

            const resolvedError = resolveAccountDeleteError(error);

            if (resolvedError.type === "validation") {
                showValidationErrors(resolvedError.errors);
                return;
            }

            showGeneralError(resolvedError.message);
        }
    };

    return (
        <section
            aria-labelledby="delete-account-title"
            className="rounded-xl border border-rose-200 bg-rose-50/50 p-5 md:p-6"
        >
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                DANGER ZONE
            </p>
            <h3 id="delete-account-title" className="mt-2 text-lg font-semibold text-brand-primary">
                アカウントを削除
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
                アカウントと保存した記事の状態・メモを削除します。この操作は元に戻せません。
            </p>
            <button type="button" onClick={openDialog} aria-haspopup="dialog"
                className="mt-6 h-12 rounded-lg border border-rose-300 bg-white px-6 text-base font-medium text-rose-700 transition-colors hover:bg-rose-50">
                アカウントを削除
            </button>

            <dialog
                ref={dialogRef}
                aria-modal="true"
                aria-labelledby={DELETE_ACCOUNT_IDS.dialogTitle}
                aria-describedby={DELETE_ACCOUNT_IDS.dialogDescription}
                onClose={() => {
                    setPassword("");
                    clearFeedback();
                }}
                onCancel={(e) => {
                    if (deleteAccountMutation.isPending) {
                        e.preventDefault();
                    }
                }}
                className="m-auto w-[calc(100%_-_2rem)] max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/40 md:p-8"
            >
                <form onSubmit={handleSubmit}>
                    <h4 id={DELETE_ACCOUNT_IDS.dialogTitle} className="text-2xl font-semibold leading-[1.3] text-brand-primary">
                        アカウントを削除しますか？
                    </h4>

                    <p id={DELETE_ACCOUNT_IDS.dialogDescription} className="mt-4 text-base leading-[1.6] text-slate-600">
                        この操作は取り消せません。確認のため、現在のパスワードを入力してください。
                    </p>

                    {generalError && (
                        <p role="alert" className="mt-6 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">
                            {generalError}
                        </p>
                    )}

                    <label className="mt-6 block">
                        <span className="mb-2 block text-base font-medium text-brand-primary">
                            現在のパスワード
                        </span>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                clearFieldError("password");
                                clearGeneralError();
                            }}
                            disabled={deleteAccountMutation.isPending}
                            required
                            maxLength={20}
                            autoComplete="current-password"
                            autoFocus
                            aria-invalid={Boolean(passwordError)}
                            aria-describedby={passwordError ? DELETE_ACCOUNT_IDS.passwordError : undefined}
                            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-brand-primary focus:border-brand-accent focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                        />

                        {passwordError && (
                            <p
                                id={DELETE_ACCOUNT_IDS.passwordError}
                                role="alert"
                                className="mt-2 text-sm leading-6 text-rose-700"
                            >
                                {passwordError}
                            </p>
                        )}
                    </label>

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={closeDialog}
                            disabled={deleteAccountMutation.isPending}
                            className="h-12 rounded-lg border border-slate-300 px-6 text-base font-medium text-brand-primary transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            キャンセル
                        </button>

                        <button
                            type="submit"
                            disabled={deleteAccountMutation.isPending}
                            className="h-12 rounded-lg bg-rose-700 px-6 text-base font-medium text-white transition-colors hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {deleteAccountMutation.isPending ? "削除中..." : "削除する"}
                        </button>
                    </div>
                </form>
            </dialog>
        </section>
    );
}
