import { Outlet } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopNav } from './AdminTopNav';

export const AdminLayout = () => {
    return (
        <div className="min-h-screen bg-gray-950">
            <div className="flex min-h-screen">
                <AdminSidebar />
                <div className="flex-1 bg-gray-950">
                    <AdminTopNav />
                    <main className="p-6 md:p-8">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
};
