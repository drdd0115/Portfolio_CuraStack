import { Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { demoBookmarkArticles } from "../../demo/fixtures/workspaceArticleFixtures";
import BookmarkRow from "../../features/bookmarks/components/BookmarkRow";
import EmptyState from "../../components/states/EmptyState";

/** Demo Fixtureを使ってブックマーク一覧UIを表示する。 */
export default function BookmarkDemoPage() {
    const bookmarkCount = demoBookmarkArticles.length;

    return (
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
            <header>
                <p className="text-sm font-medium text-brand-accent">WORKSPACE</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold text-brand-primary md:text-3xl">ブックマーク</h1>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            あとで見返したい記事をまとめて確認できます。
                        </p>
                    </div>
                    <p className="text-sm font-medium text-slate-600">{bookmarkCount}件</p>
                </div>
            </header>

            {demoBookmarkArticles.length > 0 ? (
                <section aria-label="ブックマークした記事"
                    className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                    {demoBookmarkArticles.map((article) => (
                        <BookmarkRow key={article.id} article={article} />
                    ))}
                </section>
            ) : (
                <div className="mt-8">
                    <EmptyState
                        title="ブックマークした記事はありません"
                        description="あとで見返したい記事をブックマークすると、ここに表示されます。"
                        icon={<Bookmark aria-hidden="true" className="h-10 w-10" />}
                        action={(
                            <Link to="/articles"
                                className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover">
                                記事を見つける
                            </Link>
                        )}
                    />
                </div>
            )}
        </div>
    );
}
