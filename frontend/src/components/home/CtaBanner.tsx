import { Link } from 'react-router-dom';

export const CtaBanner = () => (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand to-indigo-700 px-4 py-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMCAwdi02aC02djZoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Start managing smarter today
            </h2>
            <p className="mt-5 text-lg text-indigo-200">
                Join thousands of users who trust SubsHub to keep their subscriptions organized and under control.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                    to="/register"
                    className="rounded-2xl bg-white px-8 py-4 text-base font-semibold text-brand shadow-lg transition hover:bg-indigo-50"
                >
                    Create a free account
                </Link>
                <Link
                    to="/login"
                    className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/20"
                >
                    Sign in
                </Link>
            </div>
        </div>
    </section>
);
