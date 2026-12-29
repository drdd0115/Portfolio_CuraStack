/**
 * 記事詳細の取得中に、記事情報と判断Panelに近いPlaceholderを表示する。
 */
export default function ArticleDetailSkeleton() {
    return (
        <div
            aria-label="記事詳細を読み込み中"
            aria-busy="true"
            className="grid lg:grid-cols-[minmax(0,1fr)_352px]"
        >
            <span className="sr-only">記事詳細を読み込んでいます。</span>

            <div className="animate-pulse bg-bg-surface p-6 motion-reduce:animate-none md:p-8">
                <div className="h-4 w-48 rounded bg-slate-200" />
                <div className="mt-6 h-9 w-full rounded bg-slate-200" />
                <div className="mt-3 h-9 w-4/5 rounded bg-slate-200" />
                <div className="mt-8 h-4 w-full rounded bg-slate-100" />
                <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                <div className="mt-3 h-4 w-3/4 rounded bg-slate-100" />
                <div className="mt-8 h-12 w-40 rounded-lg bg-slate-200" />
            </div>

            <div className="animate-pulse border-t border-border-default bg-bg-subtle p-6 motion-reduce:animate-none lg:border-l lg:border-t-0">
                <div className="h-6 w-28 rounded bg-slate-200" />
                <div className="mt-6 grid grid-cols-2 gap-2">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="h-12 rounded-lg bg-slate-100" />
                    ))}
                </div>
                <div className="mt-6 h-32 rounded-lg bg-slate-100" />
                <div className="mt-6 h-12 rounded-lg bg-slate-200" />
            </div>
        </div>
    );
}
