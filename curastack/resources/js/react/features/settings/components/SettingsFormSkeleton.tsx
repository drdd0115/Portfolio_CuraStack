/** 設定フォームの初回取得中に、入力欄に近いPlaceholderを表示する。 */
export default function SettingsFormSkeleton() {
    return (
        <div aria-busy="true" aria-label="設定を読み込み中" className="space-y-6">
            <span className="sr-only">設定を読み込んでいます。</span>

            {[1, 2].map((item) => (
                <div key={item} className="animate-pulse motion-reduce:animate-none">
                    <div className="h-4 w-28 rounded bg-slate-200" />
                    <div className="mt-3 h-12 w-full rounded-lg bg-slate-100" />
                </div>
            ))}

            <div className="h-12 w-32 animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none" />
        </div>
    );
}
