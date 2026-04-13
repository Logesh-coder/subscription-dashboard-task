import { useEffect, useState } from 'react';
import { fetchPlans } from '../api/plan.api';
import { getMySubscription, subscribeToPlan } from '../api/subscription.api';
import { useToast } from '../components/common/ToastProvider';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { Plan, Subscription } from '../types';
import { formatMoney } from '../utils/format';

const PlansPage = () => {
    const [plans, setPlans] = useState<Plan[]>([]);
    const [subscription, setSubscription] = useState<Subscription | null>(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const { notifyError, notifySuccess } = useToast();

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const planData = await fetchPlans();
                setPlans(planData);
            } catch (error: any) {
                notifyError(error?.response?.data?.message || 'Unable to load plans');
            }
            try {
                const subscriptionData = await getMySubscription();
                setSubscription(subscriptionData);
            } catch {
                // subscription fetch failure is non-critical; page still shows plans
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleSubscribe = async (planId: string) => {
        setActionLoading(planId);
        try {
            const result = await subscribeToPlan(planId);
            setSubscription(result);
            notifySuccess('Subscription successful');
        } catch (error: any) {
            notifyError(error?.response?.data?.message || 'Subscription failed');
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) {
        return (
            <section className="rounded-3xl bg-white p-8 shadow-sm">
                <LoadingSkeleton />
            </section>
        );
    }

    return (
        <section className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">Choose a plan</h2>
                <p className="mt-2 text-sm text-slate-500">Select a subscription plan that fits your team or personal workflow.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {plans.map((plan) => {
                    const active = subscription?.planId === plan.id && subscription.status === 'active';
                    return (
                        <div key={plan.id} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900">{plan.name}</h3>
                                    <p className="mt-1 text-sm text-slate-500">{plan.durationInDays}-day plan</p>
                                </div>
                                {active && <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Active plan</span>}
                            </div>

                            <div className="mt-8 flex items-end gap-2">
                                <span className="text-4xl font-bold text-slate-900">{formatMoney(plan.price)}</span>
                                <span className="text-sm text-slate-500">/ month</span>
                            </div>

                            <ul className="mt-6 space-y-3 text-sm text-slate-600">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3">
                                        <span className="block h-2.5 w-2.5 rounded-full bg-brand" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                disabled={active || Boolean(actionLoading)}
                                onClick={() => handleSubscribe(plan.id)}
                                className="mt-8 w-full rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
                            >
                                {active ? 'Current plan' : actionLoading === plan.id ? 'Subscribing...' : 'Subscribe'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default PlansPage;
