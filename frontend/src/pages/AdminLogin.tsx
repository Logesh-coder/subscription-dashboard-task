import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { adminLogin } from '../api/auth.api';
import { AuthCard } from '../components/auth/AuthLayout';
import { useToast } from '../components/common/ToastProvider';
import { FieldError } from '../components/shared/FieldError';
import { PasswordInput } from '../components/shared/PasswordInput';
import { setCredentials } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

// ─── Light-theme admin login — shares AuthCard and PasswordInput primitives ───
const AdminLoginPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { notifyError, notifySuccess } = useToast();
    const { user } = useAppSelector((state) => state.auth);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    if (user) {
        return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />;
    }

    const validate = () => {
        const next: typeof errors = {};
        if (!email) next.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) next.email = 'Enter a valid email address';
        if (!password) next.password = 'Password is required';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            const data = await adminLogin(email, password);
            dispatch(setCredentials(data));
            notifySuccess('Welcome back, Admin');
            navigate('/admin/dashboard');
        } catch (error: any) {
            notifyError(error?.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="mb-8 text-center">
                    {/* Logo */}
                    <div className="mb-6 flex items-center justify-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand shadow-lg shadow-brand/40">
                            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-slate-900">SubsHub</span>
                    </div>

                    {/* Admin badge */}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-500 shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        Admin Portal
                    </span>

                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">Control Center</h1>
                    <p className="mt-2 text-sm text-slate-500">Restricted access. Authorized personnel only.</p>
                </div>

                <AuthCard>
                    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">Admin Email</label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                    </svg>
                                </span>
                                <input
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                                    }}
                                    type="email"
                                    placeholder="admin@example.com"
                                    className={`w-full rounded-2xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 ${
                                        errors.email
                                            ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                                            : 'border-slate-200 focus:border-brand focus:ring-brand/20'
                                    }`}
                                />
                            </div>
                            {errors.email && <FieldError msg={errors.email} />}
                        </div>

                        {/* Password */}
                        <PasswordInput
                            label="Password"
                            value={password}
                            onChange={(v) => {
                                setPassword(v);
                                if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                            }}
                            error={errors.password}
                        />

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-2xl bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand/30 transition duration-200 hover:bg-indigo-600 hover:shadow-lg hover:shadow-brand/40 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Authenticating...
                                </span>
                            ) : (
                                'Sign in as Admin'
                            )}
                        </button>
                    </form>
                </AuthCard>

                <div className="mt-6 space-y-3 text-center">
                    <p className="text-sm text-slate-500">
                        Not an admin?{' '}
                        <Link to="/login" className="font-semibold text-brand transition hover:text-indigo-700">
                            Go to user portal →
                        </Link>
                    </p>
                    <p className="text-xs text-slate-400">
                        <Link to="/" className="transition hover:text-slate-600">
                            ← Back to home
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;
