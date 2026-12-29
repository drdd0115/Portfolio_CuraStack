const skeletonItems = [1, 2, 3] as const;

/**
 * 記事一覧の取得中に、取得後と近い高さのPlaceholderを表示する。
 */
export default function ArticleListSkeleton() {
    return (
        <div
            aria-label="記事を読み込み中"
            aria-busy="true"
            className="divide-y divide-border-default border-y border-border-default"
        >
            <span className="sr-only">
                記事を読み込んでいます。
            </span>

            {skeletonItems.map((item) => (
                <div
                    key={item}
                    className="animate-pulse px-4 py-5 motion-reduce:animate-none md:px-6 md:py-6"
                >
                    <div className="flex items-start gap-3 md:gap-4">
                        <div className="h-10 w-10 shrink-0 rounded-md bg-slate-200" />
                        <div className="min-w-0 flex-1">
                            <div className="h-5 w-4/5 rounded bg-slate-200" />
                            <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                            <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
                            <div className="mt-3 h-3 w-1/2 rounded bg-slate-200" />
                        </div>
                        <div className="h-7 w-16 shrink-0 rounded-full bg-slate-200" />
                    </div>
                </div>
            ))}
        </div>
    );
}
