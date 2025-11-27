export interface Feature {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
    iconColor: string;
}

export interface HowItWorksStep {
    number: number;
    title: string;
    description: string;
}

