import { NavLink } from 'react-router-dom';

const adminNavItems = [
    { label: 'Dashboard', href: '/admin/dashboard' },
    { label: 'Subscriptions', href: '/admin/subscriptions' },
];

export const AdminSidebar = () => {
    return (
        <aside className="hidden w-72 flex-col gap-4 border-r border-gray-800 bg-gray-950 px-5 py-8 text-gray-200 md:flex">
            <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Admin Portal</p>
                <h2 className="text-2xl font-semibold text-white">Control Center</h2>
            </div>
            <nav className="mt-8 flex flex-col gap-2">
                {adminNavItems.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                        className={({ isActive }) =>
                            `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                                isActive
                                    ? 'bg-violet-600 text-white shadow-lg'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            }`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};
