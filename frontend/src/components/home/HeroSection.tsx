import { Link } from 'react-router-dom';
import { HERO_STATS } from '../../constants/home.constants';

export const HeroSection = () => (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800 px-4 py-32 text-white sm:px-6 lg:px-8">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-brand/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-indigo-800/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-widest text-indigo-300 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                SUBSCRIPTION MANAGEMENT PLATFORM
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Subscription Management{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                    Made Simple
                </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                One platform to manage all your subscription plans, track active memberships, and give your team
                the admin controls they need — all secured with JWT authentication.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                    to="/register"
                    className="rounded-2xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/30 transition duration-200 hover:bg-indigo-500 hover:shadow-xl hover:shadow-brand/40"
                >
                    Get Started — It's Free
                </Link>
                <a
                    href="#pricing"
                    className="rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-white/10"
                >
                    View Plans
                </a>
            </div>

            {/* Stats strip */}
            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 border-t border-white/10 pt-10">
                {HERO_STATS.map((stat) => (
                    <div key={stat.label} className="text-center">
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                        <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);
