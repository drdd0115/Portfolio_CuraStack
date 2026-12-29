type PageErrorStateProps = {
    title: string;
    description: string;
    onRetry: () => void;
    headingLevel?: "h1" | "h3";
};

/** 画面の主要データを取得できない場合に、説明と再試行を表示する。 */
export default function PageErrorState({ title, description, onRetry, headingLevel = "h1"}:PageErrorStateProps) {
    const Heading = headingLevel;

    return (
        <div role="alert" className="border-y border-danger/20 bg-danger-subtle px-6 py-12 text-center">
            <Heading className="text-lg font-semibold text-danger">
                {title}
            </Heading>
            <p className="mt-2 text-sm leading-6 text-danger">
                {description}
            </p>
            <button
                type="button"
                onClick={onRetry}
                className="mt-5 min-h-11 rounded-md bg-action-primary px-5 text-sm font-medium text-white hover:bg-action-primary-hover"
            >
                再読み込み
            </button>
        </div>
    );
}
