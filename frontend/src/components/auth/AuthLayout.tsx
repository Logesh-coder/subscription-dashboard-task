import { Link } from 'react-router-dom';

// ─── SubsHub logo mark (reusable inside AuthLayout) ───────────────────────────
const LogoMark = ({ large = false }: { large?: boolean }) => {
    const box = large ? 'h-9 w-9 rounded-xl' : 'h-8 w-8 rounded-lg';
    const icon = large ? 'h-5 w-5' : 'h-4 w-4';
    const text = large ? 'text-xl' : 'text-lg';
    return (
        <div className="flex items-center gap-3">
            <div className={`flex ${box} items-center justify-center bg-brand shadow-lg shadow-brand/40`}>
                <svg className={`${icon} text-white`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
            </div>
            <span className={`${text} font-bold text-white`}>SubsHub</span>
        </div>
    );
};

export interface AuthLayoutProps {
    /** Content rendered in the dark left brand panel */
    brandPanel: React.ReactNode;
    /** The right-side form area content */
    children: React.ReactNode;
}

/**
 * Two-column auth layout — dark brand panel (left) + light form area (right).
 * Shared by Login, Register, and AdminLogin (light variant).
 */
export const AuthLayout = ({ brandPanel, children }: AuthLayoutProps) => (
    <div className="flex min-h-screen">
        {/* ── Left: dark brand panel ─────────────────────────────────────────── */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800 px-12 py-12 lg:flex lg:w-2/5">
            <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-indigo-800/30 blur-3xl" />

            {/* Logo */}
            <div className="relative">
                <LogoMark large />
            </div>

            {/* Slot for page-specific brand content */}
            <div className="relative">{brandPanel}</div>

            <p className="relative text-xs text-slate-600"></p>
        </div>

        {/* ── Right: form area ────────────────────────────────────────────────── */}
        <div className="flex flex-1 flex-col items-center justify-center bg-slate-50 px-6 py-12 sm:px-12">
            {/* Mobile logo */}
            <div className="mb-8 flex items-center gap-2.5 lg:hidden">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand">
                    <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6z" />
                    </svg>
                </div>
                <span className="text-lg font-bold text-slate-900">SubsHub</span>
            </div>

            {children}
        </div>
    </div>
);

// ─── Convenience sub-component: feature bullet list used on brand panels ──────
export const BrandFeatureList = ({ items }: { items: string[] }) => (
    <ul className="space-y-4">
        {items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand/30">
                    <svg className="h-3 w-3 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </span>
                {item}
            </li>
        ))}
    </ul>
);

// ─── White card that wraps the form ───────────────────────────────────────────
export const AuthCard = ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60 ring-1 ring-slate-100">
        {children}
    </div>
);

// ─── Back-to-home link ────────────────────────────────────────────────────────
export const BackToHome = () => (
    <p className="text-xs text-slate-400">
        <Link to="/" className="transition hover:text-slate-600">
            ← Back to home
        </Link>
    </p>
);
