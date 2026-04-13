import { Link } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { Plan } from '../../types';
import { formatMoney } from '../../utils/format';

interface Props {
    plan: Plan;
    highlighted?: boolean;
}

export const PricingCard = ({ plan, highlighted = false }: Props) => {
    const { user } = useAppSelector((state) => state.auth);
    // Authenticated users go to the plans page to subscribe; guests go to login
    const ctaHref = user ? '/plans' : '/login';

    return (
        <div
            className={`relative flex flex-col rounded-3xl border p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                highlighted
                    ? 'border-brand bg-brand text-white shadow-xl shadow-brand/25'
                    : 'border-slate-200 bg-white shadow-sm'
            }`}
        >
            {highlighted && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-4 py-1 text-xs font-bold tracking-wide text-amber-900 shadow-md">
                    Most Popular
                </span>
            )}

            {/* Plan header */}
            <div>
                <h3 className={`text-xl font-bold ${highlighted ? 'text-white' : 'text-slate-900'}`}>
                    {plan.name}
                </h3>
                <p className={`mt-1 text-sm ${highlighted ? 'text-indigo-200' : 'text-slate-500'}`}>
                    {plan.durationInDays}-day billing cycle
                </p>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-end gap-1">
                <span className={`text-5xl font-extrabold tracking-tight ${highlighted ? 'text-white' : 'text-slate-900'}`}>
                    {formatMoney(plan.price)}
                </span>
                <span className={`mb-2 text-sm font-medium ${highlighted ? 'text-indigo-200' : 'text-slate-500'}`}>
                    / mo
                </span>
            </div>

            {/* Divider */}
            <div className={`my-6 h-px ${highlighted ? 'bg-white/20' : 'bg-slate-100'}`} />

            {/* Feature list */}
            <ul className="flex-1 space-y-3">
                {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                        <span
                            className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                                highlighted ? 'bg-white/20' : 'bg-brand/10'
                            }`}
                        >
                            <svg
                                className={`h-3 w-3 ${highlighted ? 'text-white' : 'text-brand'}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </span>
                        <span className={highlighted ? 'text-indigo-100' : 'text-slate-600'}>{feature}</span>
                    </li>
                ))}
            </ul>

            {/* CTA */}
            <Link
                to={ctaHref}
                className={`mt-8 block rounded-2xl px-5 py-3.5 text-center text-sm font-semibold transition duration-200 ${
                    highlighted
                        ? 'bg-white text-brand hover:bg-indigo-50'
                        : 'bg-brand text-white hover:bg-indigo-600'
                }`}
            >
                Subscribe Now
            </Link>
        </div>
    );
};
