import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMySubscription } from '../api/subscription.api';
import { useToast } from '../components/common/ToastProvider';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { useAppSelector } from '../store/hooks';
import { Subscription } from '../types';
import { calculateDaysLeft, formatDate, formatMoney } from '../utils/format';

const DashboardPage = () => {
    const { user } = useAppSelector((state) => state.auth);
    const [subscription, setSubscription] = useState<Subscription | null>(null);
    const [loading, setLoading] = useState(true);
    const { notifyError } = useToast();

    useEffect(() => {
        const loadSubscription = async () => {
            setLoading(true);
            try {
                const result = await getMySubscription();
                setSubscription(result);
            } catch (error: any) {
                notifyError(error?.response?.data?.message || 'Unable to load subscription');
            } finally {
                setLoading(false);
            }
        };

        loadSubscription();
    }, [notifyError]);

    if (loading) {
        return (
            <section className="rounded-3xl bg-white p-8 shadow-sm">
                <LoadingSkeleton />
            </section>
        );
    }

    return (
        <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Account</p>
                    <h2 className="mt-4 text-2xl font-semibold text-slate-900">{user?.name}</h2>
                    <p className="mt-1 text-sm text-slate-500">{user?.email}</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Plan</p>
                    <h2 className="mt-4 text-2xl font-semibold text-slate-900">{subscription?.plan.name ?? 'No active plan'}</h2>
                    <p className="mt-1 text-sm text-slate-500">{subscription ? formatMoney(subscription.plan.price) : 'Subscribe to start'} / month</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Status</p>
                    <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${subscription?.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
                        {subscription?.status ?? 'Inactive'}
                    </span>
                </div>
            </div>

            {subscription ? (
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <p className="text-sm text-slate-500">Active subscription details</p>
                            <h3 className="mt-3 text-2xl font-semibold text-slate-900">{subscription.plan.name}</h3>
                        </div>
                        <div className="rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-700">
                            <p>Days left</p>
                            <p className="mt-2 text-3xl font-semibold text-slate-900">{calculateDaysLeft(subscription.endDate)}</p>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-3xl bg-slate-50 p-6">
                            <span className="text-sm text-slate-500">Start date</span>
                            <p className="mt-2 font-semibold text-slate-900">{formatDate(subscription.startDate)}</p>
                        </div>
                        <div className="rounded-3xl bg-slate-50 p-6">
                            <span className="text-sm text-slate-500">Expiry date</span>
                            <p className="mt-2 font-semibold text-slate-900">{formatDate(subscription.endDate)}</p>
                        </div>
                        <div className="rounded-3xl bg-slate-50 p-6">
                            <span className="text-sm text-slate-500">Amount</span>
                            <p className="mt-2 font-semibold text-slate-900">{formatMoney(subscription.plan.price)}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <h3 className="text-xl font-semibold text-slate-900">No active subscription yet</h3>
                    <p className="mt-3 text-slate-500">Visit the plans page to choose the best plan for your workflow.</p>
                    <Link to="/plans" className="mt-6 inline-flex rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600">
                        Explore plans
                    </Link>
                </div>
            )}
        </section>
    );
};

export default DashboardPage;
