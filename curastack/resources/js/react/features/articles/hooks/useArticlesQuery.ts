import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchArticles, type ArticleListParams } from "../../../services/articleApi";

/**
 * 記事一覧APIをReact Query経由で取得する。
 */
export function useArticlesQuery(params: ArticleListParams) {
    return useQuery({
        // 検索条件ごとにキャッシュを分け、条件変更時に自動で再取得する
        queryKey: ["articles", params],
        queryFn: () => fetchArticles(params),

        // 条件変更中も直前の記事一覧を維持し、画面全体のちらつきを防ぐ
        placeholderData: keepPreviousData,
    });
}
