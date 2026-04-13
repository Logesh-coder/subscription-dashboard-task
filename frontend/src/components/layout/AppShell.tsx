import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

export const AppShell = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            <div className="flex min-h-screen">
                <Sidebar />
                <div className="flex-1">
                    <TopNav />
                    <main className="p-6 md:p-8">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
};
