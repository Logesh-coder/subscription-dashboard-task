import { Plan } from '../../types';
import { PricingCard } from '../ui/PricingCard';
import { SectionHeader } from '../shared/SectionHeader';

interface PricingSectionProps {
    plans: Plan[];
    loading: boolean;
}

const LoadingSkeletonCards = () => (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-96 animate-pulse rounded-3xl bg-slate-100" />
        ))}
    </div>
);

export const PricingSection = ({ plans, loading }: PricingSectionProps) => (
    <section id="pricing" className="bg-white px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
            <SectionHeader
                eyebrow="Pricing"
                title="Transparent, no-surprise pricing"
                description="Pick a plan that works for you. Upgrade or downgrade at any time."
            />

            <div className="mt-16">
                {loading ? (
                    <LoadingSkeletonCards />
                ) : plans.length === 0 ? (
                    <p className="text-center text-slate-500">No plans available right now.</p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {plans.map((plan, index) => (
                            <PricingCard
                                key={plan.id}
                                plan={plan}
                                highlighted={index === 1}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    </section>
);
