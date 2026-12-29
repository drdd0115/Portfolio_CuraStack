/**
 * Landingで表示する判断ステータスの文言とSemantic Color。
 */
export const DECISION_STATUS_PRESENTATIONS = [
    {
        value: "unselected",
        label: "未判断",
        description: "まだ判断していない記事",
        className: "border-slate-300 bg-slate-100 text-slate-600",
    },
    {
        value: "accepted",
        label: "採用",
        description: "知識として残す",
        className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    {
        value: "pending",
        label: "保留",
        description: "あとで再確認する",
        className: "border-amber-200 bg-amber-50 text-amber-700",
    },
    {
        value: "rejected",
        label: "却下",
        description: "今回は不要",
        className: "border-rose-200 bg-rose-50 text-rose-700",
    },
] as const;