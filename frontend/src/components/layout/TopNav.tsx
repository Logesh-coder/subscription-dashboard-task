import { logoutRequest } from '../../api/auth.api';
import { logout } from '../../store/authSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export const TopNav = () => {
    const dispatch = useAppDispatch();
    const { user, refreshToken } = useAppSelector((state) => state.auth);

    const handleLogout = async () => {
        if (refreshToken) {
            try {
                await logoutRequest(refreshToken);
            } catch {
                // proceed with local logout even if the API call fails
            }
        }
        dispatch(logout());
    };

    return (
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
            <div>
                <p className="text-sm text-slate-500">Welcome back,</p>
                <h1 className="text-xl font-semibold text-slate-900">{user?.name}</h1>
            </div>
            <div className="flex items-center gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{user?.role.toUpperCase()}</span>
                <button
                    onClick={handleLogout}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};
