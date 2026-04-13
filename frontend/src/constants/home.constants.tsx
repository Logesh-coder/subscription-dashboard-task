// ─── Static data for the HomePage sections ────────────────────────────────────

export interface FeatureItem {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface WorkflowStep {
    step: string;
    title: string;
    description: string;
}

export interface StatItem {
    value: string;
    label: string;
}

export const HERO_STATS: StatItem[] = [
    { value: '10K+', label: 'Active users' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '4 Plans', label: 'To choose from' },
    { value: 'JWT', label: 'Secure auth' },
];

export const FEATURES: FeatureItem[] = [
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 12c0 6.627 5.373 12 12 12 6.628 0 12-5.373 12-12 0-1.845-.416-3.591-1.16-5.147" />
            </svg>
        ),
        title: 'Secure JWT Authentication',
        description:
            'Industry-standard access and refresh token architecture keeps your account safe with automatic token rotation.',
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
            </svg>
        ),
        title: 'Role-Based Admin Dashboard',
        description:
            'Separate admin and user portals with dedicated login flows, protecting your management controls from regular users.',
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
        ),
        title: 'Active Plan Tracking',
        description:
            'Know exactly when your subscription expires with real-time countdown, billing dates, and status indicators.',
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
            </svg>
        ),
        title: 'Subscription History',
        description:
            'Admins get full visibility into all user subscriptions with powerful search, filtering, and pagination tools.',
    },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
    {
        step: '01',
        title: 'Create your account',
        description:
            'Sign up in seconds with just your name and email. No credit card required to get started.',
    },
    {
        step: '02',
        title: 'Choose a plan',
        description:
            'Browse our straightforward pricing and pick the plan that fits your workflow and team size.',
    },
    {
        step: '03',
        title: 'Manage everything',
        description:
            'Track your active subscription, monitor expiry dates, and switch plans whenever you need to.',
    },
];
