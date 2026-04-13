import { Navigate, Route, Routes } from 'react-router-dom';
import AdminRoute from './components/common/AdminRoute';
import UserRoute from './components/common/UserRoute';
import { AdminLayout } from './components/layout/AdminLayout';
import { AppShell } from './components/layout/AppShell';
import AdminDashboardPage from './pages/AdminDashboard';
import AdminLoginPage from './pages/AdminLogin';
import AdminSubscriptionsPage from './pages/AdminSubscriptions';
import DashboardPage from './pages/Dashboard';
import HomePage from './pages/Home';
import LoginPage from './pages/Login';
import PlansPage from './pages/Plans';
import RegisterPage from './pages/Register';

function App() {
    return (
        <div className="min-h-screen">
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route
                    element={
                        <UserRoute>
                            <AppShell />
                        </UserRoute>
                    }
                >
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/plans" element={<PlansPage />} />
                </Route>

                <Route path="/admin/login" element={<AdminLoginPage />} />

                <Route
                    element={
                        <AdminRoute>
                            <AdminLayout />
                        </AdminRoute>
                    }
                >
                    <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                    <Route path="/admin/subscriptions" element={<AdminSubscriptionsPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}

export default App;
