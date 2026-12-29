import type { Article, ArticleStatus } from "../../services/articleApi";

export type DecisionStatus = Exclude<ArticleStatus, "unselected">;

export type DemoWorkspaceArticle = Article & {
    isBookmarked: boolean;
    decidedAt: string | null;
    isAvailable: boolean;
};

export type DemoHistoryArticle = Omit<
    DemoWorkspaceArticle,
    "user_status" | "decidedAt"
> & {
    user_status: DecisionStatus;
    decidedAt: string;
};

/**
 * 現在日時から指定日数だけ前の日時をDemo Data用に生成する。
 */
function createDaysAgoDate(daysAgo: number): string {
    const date = new Date();

    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
}

const demoWorkspaceArticles: readonly DemoWorkspaceArticle[] = [
    {
        id: 90001,
        title: "React Server Componentsの設計から学ぶ責務分離とデータ取得の考え方",
        summary:
            "Server Componentsを利用するときのコンポーネント設計と、Client Componentsとの責務分離を解説した記事です。",
        url: "https://react.dev/reference/rsc/server-components",
        published_at: createDaysAgoDate(3),
        fetched_at: createDaysAgoDate(2),
        source: {
            id: 101,
            name: "React",
        },
        categories: [
            {
                id: 201,
                name: "React",
            },
            {
                id: 202,
                name: "JavaScript",
            },
        ],
        user_status: "accepted",
        memo:
            "ServerとClientの境界を先に決める考え方が参考になる。次の画面設計でも責務分離を意識したい。",
        isBookmarked: true,
        decidedAt: createDaysAgoDate(1),
        isAvailable: true,
    },
    {
        id: 90002,
        title: "Laravel Queueを使った非同期処理の設計",
        summary:
            "時間のかかる処理をHTTPリクエストから分離し、Queue Workerで実行するための基本設計を説明しています。",
        url: "https://laravel.com/docs/queues",
        published_at: createDaysAgoDate(12),
        fetched_at: createDaysAgoDate(11),
        source: {
            id: 102,
            name: "Laravel",
        },
        categories: [
            {
                id: 203,
                name: "Laravel",
            },
            {
                id: 204,
                name: "PHP",
            },
        ],
        user_status: "pending",
        memo:
            "Supervisorや本番環境でのWorker管理方法を、デプロイ工程で改めて確認する。",
        isBookmarked: false,
        decidedAt: createDaysAgoDate(8),
        isAvailable: true,
    },
    {
        id: 90003,
        title: "TypeScriptで安全なAPIレスポンス型を設計する",
        summary:
            "APIレスポンスと画面表示用データを分離し、変更に強い型を作る方法を紹介しています。",
        url: "https://www.typescriptlang.org/docs/",
        published_at: createDaysAgoDate(25),
        fetched_at: createDaysAgoDate(24),
        source: {
            id: 103,
            name: "TypeScript",
        },
        categories: [
            {
                id: 205,
                name: "TypeScript",
            },
        ],
        user_status: "accepted",
        memo:
            "API型をそのまま画面全体へ広げず、画面用の型へ変換する設計を試したい。",
        isBookmarked: true,
        decidedAt: createDaysAgoDate(20),
        isAvailable: true,
    },
    {
        id: 90004,
        title: "現在のプロジェクトでは採用しない状態管理パターンの比較",
        summary:
            "複数の状態管理方法を比較した記事ですが、現在のCuraStackには適合しないと判断しました。",
        url: "https://example.com/unavailable-article",
        published_at: createDaysAgoDate(40),
        fetched_at: createDaysAgoDate(39),
        source: {
            id: 104,
            name: "Engineering Blog",
        },
        categories: [
            {
                id: 206,
                name: "Architecture",
            },
        ],
        user_status: "rejected",
        memo: null,
        isBookmarked: true,
        decidedAt: createDaysAgoDate(35),
        isAvailable: false,
    },
    {
        id: 90005,
        title: "Webアクセシビリティの基礎チェックリスト",
        summary:
            "キーボード操作、見出し構造、フォームラベルなど、画面実装時に確認したい項目をまとめています。",
        url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
        published_at: createDaysAgoDate(5),
        fetched_at: createDaysAgoDate(4),
        source: {
            id: 105,
            name: "W3C",
        },
        categories: [
            {
                id: 207,
                name: "Accessibility",
            },
        ],
        user_status: "unselected",
        memo: null,
        isBookmarked: true,
        decidedAt: null,
        isAvailable: true,
    },
];

function isHistoryArticle(article: DemoWorkspaceArticle): article is DemoHistoryArticle {
    return (
        article.user_status !== "unselected"
        && article.decidedAt !== null
    );
}

export const demoBookmarkArticles = demoWorkspaceArticles.filter((article) => article.isBookmarked);
export const demoHistoryArticles = demoWorkspaceArticles.filter(isHistoryArticle);
