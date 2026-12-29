import {
    Bookmark,
    CircleCheckBig,
    CircleHelp,
    Clock3,
    FileText,
    History,
    XCircle,
    type LucideIcon,
} from "lucide-react";
import type { ArticleStatus } from "../../services/articleApi";

export type AppNavigationItem = {
    id: string;
    label: string;
    mobileLabel?: string;
    href: string;
    activePath: string;
    icon: LucideIcon;
    status?: ArticleStatus;
    demo?: boolean;
};

export const workspaceNavigation: readonly AppNavigationItem[] = [
    {
        id: "articles",
        label: "記事一覧",
        mobileLabel: "記事",
        href: "/articles",
        activePath: "/articles",
        icon: FileText,
    },
    {
        id: "bookmarks",
        label: "ブックマーク",
        href: "/bookmarks",
        activePath: "/bookmarks",
        icon: Bookmark,
        demo: true,
    },
];

export const decisionNavigation: readonly AppNavigationItem[] = [
    {
        id: "history",
        label: "判断履歴",
        href: "/history",
        activePath: "/history",
        icon: History,
        demo: true,
    },
    {
        id: "unselected",
        label: "未判断",
        href: "/articles?status=unselected",
        activePath: "/articles",
        icon: CircleHelp,
        status: "unselected",
    },
    {
        id: "accepted",
        label: "採用",
        href: "/history?status=accepted",
        activePath: "/history",
        icon: CircleCheckBig,
        status: "accepted",
        demo: true,
    },
    {
        id: "pending",
        label: "保留",
        href: "/history?status=pending",
        activePath: "/history",
        icon: Clock3,
        status: "pending",
        demo: true,
    },
    {
        id: "rejected",
        label: "却下",
        href: "/history?status=rejected",
        activePath: "/history",
        icon: XCircle,
        status: "rejected",
        demo: true,
    },
];

export const mobilePrimaryNavigation = [
    workspaceNavigation[0],
    workspaceNavigation[1],
    decisionNavigation[0],
] as const;

/**
 * 現在のURLからNavigation ItemのActive状態を判定する。
 */
export function isNavigationItemActive(
    item: AppNavigationItem,
    pathname: string,
    search: string,
): boolean {
    const appliedStatus = new URLSearchParams(search).get("status");

    if (item.status) {
        return (
            pathname === item.activePath &&
            appliedStatus === item.status
        );
    }

    if (item.id === "articles") {
        const isArticleRoute =
            pathname === "/articles" ||
            pathname.startsWith("/articles/");

        return (
            isArticleRoute &&
            !(
                pathname === "/articles" &&
                appliedStatus === "unselected"
            )
        );
    }

    if (item.id === "history") {
        return (
            pathname === "/history" &&
            appliedStatus === null
        );
    }

    return pathname === item.activePath;
}
