import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

export const PublicNavbar = () => {
    const { user } = useAppSelector((state) => state.auth);
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand shadow-md shadow-brand/30">
                        <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                        </svg>
                    </div>
                    <span className="text-lg font-bold tracking-tight text-slate-900">SubsHub</span>
                </Link>

                {/* Desktop nav links */}
                <div className="hidden items-center gap-8 md:flex">
                    <Link to="/" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Home
                    </Link>
                    <a href="#pricing" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Plans
                    </a>
                    <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        Features
                    </a>
                </div>

                {/* Desktop actions */}
                <div className="hidden items-center gap-3 md:flex">
                    {user ? (
                        <Link
                            to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600"
                        >
                            {user.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                                Sign in
                            </Link>
                            <Link
                                to="/register"
                                className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600"
                            >
                                Get started
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? (
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div className="border-t border-slate-100 bg-white/95 px-4 py-5 md:hidden">
                    <div className="flex flex-col gap-1">
                        <Link
                            to="/"
                            onClick={closeMenu}
                            className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Home
                        </Link>
                        <a
                            href="#pricing"
                            onClick={closeMenu}
                            className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Plans
                        </a>
                        <a
                            href="#features"
                            onClick={closeMenu}
                            className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Features
                        </a>
                        <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
                            {user ? (
                                <Link
                                    to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                                    onClick={closeMenu}
                                    className="rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white"
                                >
                                    {user.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className="rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-medium text-slate-700"
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        to="/register"
                                        onClick={closeMenu}
                                        className="rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white"
                                    >
                                        Get started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};
