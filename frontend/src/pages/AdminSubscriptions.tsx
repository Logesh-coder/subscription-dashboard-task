import { useEffect, useState } from 'react';
import { fetchSubscriptions } from '../api/admin.api';
import { useToast } from '../components/common/ToastProvider';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import { Subscription } from '../types';
import { formatDate } from '../utils/format';

const AdminSubscriptionsPage = () => {
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState('');
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const { notifyError } = useToast();

    useEffect(() => {
        const loadSubscriptions = async () => {
            setLoading(true);
            try {
                const result = await fetchSubscriptions(page, limit, search);
                setSubscriptions(result.items);
                setTotalPages(result.pages);
            } catch (error: any) {
                notifyError(error?.response?.data?.message || 'Unable to load subscriptions');
            } finally {
                setLoading(false);
            }
        };
        loadSubscriptions();
    }, [page, search]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <section className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-2xl font-semibold text-slate-900">Manage subscriptions</h2>
                        <p className="mt-2 text-sm text-slate-500">View and search all active and expired subscriptions.</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by email"
                            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 sm:w-80"
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
                {loading ? (
                    <LoadingSkeleton />
                ) : subscriptions.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
                        No subscriptions found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                            <thead className="bg-slate-50 text-slate-500">
                                <tr>
                                    <th className="px-4 py-4 font-medium">User</th>
                                    <th className="px-4 py-4 font-medium">Plan</th>
                                    <th className="px-4 py-4 font-medium">Start</th>
                                    <th className="px-4 py-4 font-medium">Expiry</th>
                                    <th className="px-4 py-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 bg-white">
                                {subscriptions.map((subscription) => (
                                    <tr key={subscription.id}>
                                        <td className="px-4 py-4">
                                            <p className="font-semibold text-slate-900">{subscription.user?.name ?? 'Unknown user'}</p>
                                            <p className="text-sm text-slate-500">{subscription.user?.email ?? subscription.userId}</p>
                                        </td>
                                        <td className="px-4 py-4">{subscription.plan.name}</td>
                                        <td className="px-4 py-4">{formatDate(subscription.startDate)}</td>
                                        <td className="px-4 py-4">{formatDate(subscription.endDate)}</td>
                                        <td className="px-4 py-4">
                                            <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${subscription.status === 'active'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-slate-100 text-slate-700'
                                                }`}>
                                                {subscription.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between rounded-3xl bg-white p-6 shadow-sm">
                <div className="text-sm text-slate-500">
                    Page {page} of {totalPages}
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page === 1}
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={page === totalPages}
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AdminSubscriptionsPage;
