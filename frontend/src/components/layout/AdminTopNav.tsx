import { logoutRequest } from '../../api/auth.api';
import { logout } from '../../store/authSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export const AdminTopNav = () => {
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
        <header className="flex items-center justify-between border-b border-gray-800 bg-gray-900 px-6 py-4 shadow-sm">
            <div>
                <p className="text-sm text-gray-500">Admin account</p>
                <h1 className="text-xl font-semibold text-white">{user?.name}</h1>
            </div>
            <div className="flex items-center gap-3">
                <span className="rounded-full border border-violet-700 bg-violet-900/30 px-3 py-1 text-xs font-semibold text-violet-300">
                    ADMIN
                </span>
                <button
                    onClick={handleLogout}
                    className="rounded-full border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-gray-700 hover:text-white"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};
