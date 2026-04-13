import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

interface Props {
    children: ReactNode;
}

// Allows only authenticated users with role=admin.
// Unauthenticated visitors go to /admin/login; regular users go back to /dashboard.
const AdminRoute = ({ children }: Props) => {
    const { user } = useAppSelector((state) => state.auth);
    if (!user) return <Navigate to="/admin/login" replace />;
    if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;
    return <>{children}</>;
};

export default AdminRoute;
