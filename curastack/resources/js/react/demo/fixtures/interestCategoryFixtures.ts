export type DemoInterestCategory = {
    id: string;
    name: string;
};

export const demoInterestCategories: readonly DemoInterestCategory[] = [
    { id: "react", name: "React" },
    { id: "typescript", name: "TypeScript" },
    { id: "laravel", name: "Laravel" },
    { id: "php", name: "PHP" },
    { id: "javascript", name: "JavaScript" },
    { id: "aws", name: "AWS" },
    { id: "docker", name: "Docker" },
    { id: "ai", name: "AI" },
] as const;
