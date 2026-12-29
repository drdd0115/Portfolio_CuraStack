import DeleteAccountSection from "../../features/settings/components/DeleteAccountSection";
import SettingsLayout from "../../features/settings/components/SettingsLayout";

/** 取り消せないアカウント操作を通常設定から分離して表示する。 */
export default function AccountSettingsPage() {
    return (
        <SettingsLayout
            title="アカウント"
            description="アカウントに関する重要な操作を管理します。"
        >
            <DeleteAccountSection />
        </SettingsLayout>
    );
}
