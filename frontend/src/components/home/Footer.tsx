import { Link } from 'react-router-dom';

const SubsHubLogo = ({ size = 'md' }: { size?: 'sm' | 'md' }) => {
    const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-8 w-8';
    const iconInner = size === 'sm' ? 'h-4 w-4' : 'h-4 w-4';
    const textSize = size === 'sm' ? 'text-lg' : 'text-lg';

    return (
        <div className="flex items-center gap-2.5">
            <div className={`flex ${iconSize} items-center justify-center rounded-lg bg-brand`}>
                <svg className={`${iconInner} text-white`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
            </div>
            <span className={`${textSize} font-bold text-white`}>SubsHub</span>
        </div>
    );
};

export const Footer = () => (
    <footer className="bg-slate-950 px-4 py-16 text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-4">
                {/* Brand */}
                <div className="lg:col-span-2">
                    <SubsHubLogo />
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
                        A modern subscription management dashboard built for teams that value simplicity and security.
                    </p>
                </div>

                {/* Product links */}
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-300">Product</h4>
                    <ul className="mt-5 space-y-3 text-sm">
                        <li><Link to="/" className="transition hover:text-white">Home</Link></li>
                        <li><a href="#pricing" className="transition hover:text-white">Pricing</a></li>
                        <li><a href="#features" className="transition hover:text-white">Features</a></li>
                    </ul>
                </div>

                {/* Account links */}
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-300">Account</h4>
                    <ul className="mt-5 space-y-3 text-sm">
                        <li><Link to="/login" className="transition hover:text-white">Sign in</Link></li>
                        <li><Link to="/register" className="transition hover:text-white">Register</Link></li>
                        <li><Link to="/admin/login" className="transition hover:text-white">Admin portal</Link></li>
                    </ul>
                </div>
            </div>

            <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
                <p className="text-xs text-slate-600">© {new Date().getFullYear()} SubsHub. All rights reserved.</p>
                <p className="text-xs text-slate-600">Built with React, TypeScript & TailwindCSS</p>
            </div>
        </div>
    </footer>
);
