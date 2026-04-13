import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

const AdminDashboardPage = () => {
    const { user } = useAppSelector((state) => state.auth);

    return (
        <section className="space-y-6">
            <div className="rounded-3xl border border-gray-800 bg-gray-900 p-8">
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Admin Portal</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Welcome back, {user?.name}</h2>
                <p className="mt-2 text-gray-400">
                    Manage platform subscriptions and users from the control center.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-3xl border border-gray-800 bg-gray-900 p-6">
                    <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Account</p>
                    <h3 className="mt-4 text-xl font-semibold text-white">{user?.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">{user?.email}</p>
                    <span className="mt-3 inline-flex rounded-full border border-violet-700 bg-violet-900/30 px-3 py-1 text-xs font-semibold text-violet-300">
                        ADMIN
                    </span>
                </div>

                <div className="rounded-3xl border border-gray-800 bg-gray-900 p-6">
                    <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Quick Actions</p>
                    <div className="mt-4 flex flex-col gap-3">
                        <Link
                            to="/admin/subscriptions"
                            className="flex items-center justify-between rounded-2xl bg-gray-800 px-4 py-3 text-sm font-medium text-gray-200 transition hover:bg-gray-700"
                        >
                            <span>Manage Subscriptions</span>
                            <span className="text-gray-500">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdminDashboardPage;
