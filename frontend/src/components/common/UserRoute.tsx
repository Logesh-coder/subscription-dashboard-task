import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

interface Props {
    children: ReactNode;
}

// Allows only authenticated users with role=user.
// Admins are sent to their own portal; unauthenticated visitors go to /login.
const UserRoute = ({ children }: Props) => {
    const { user } = useAppSelector((state) => state.auth);
    if (!user) return <Navigate to="/login" replace />;
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return <>{children}</>;
};

export default UserRoute;
