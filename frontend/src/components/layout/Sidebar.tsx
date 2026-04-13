import { NavLink } from 'react-router-dom';

const navItems = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Plans', href: '/plans' },
];

export const Sidebar = () => {
    return (
        <aside className="hidden w-72 flex-col gap-4 border-r border-slate-200 bg-slate-950 px-5 py-8 text-slate-200 md:flex">
            <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">User Portal</p>
                <h2 className="text-2xl font-semibold text-white">Subscription Hub</h2>
            </div>
            <nav className="mt-8 flex flex-col gap-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                        className={({ isActive }) =>
                            `rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-brand text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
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
