import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { login } from '../api/auth.api';
import { AuthCard, AuthLayout, BackToHome, BrandFeatureList } from '../components/auth/AuthLayout';
import { useToast } from '../components/common/ToastProvider';
import { FieldError } from '../components/shared/FieldError';
import { PasswordInput } from '../components/shared/PasswordInput';
import { setCredentials } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

// ─── Brand panel content ───────────────────────────────────────────────────────
const LoginBrandPanel = () => (
    <div className="space-y-8">
        <div>
            <h2 className="text-4xl font-extrabold leading-tight text-white">
                Manage your subscriptions with confidence
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
                Track your active plans, monitor renewal dates, and stay in full control — all from one clean dashboard.
            </p>
        </div>

        <BrandFeatureList
            items={[
                'Real-time subscription status',
                'Secure JWT-based authentication',
                'Instant plan upgrades and changes',
                'Role-based access management',
            ]}
        />
    </div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────
const LoginPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { notifyError, notifySuccess } = useToast();
    const { user } = useAppSelector((state) => state.auth);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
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
        else if (password.length < 8) next.password = 'Password must be at least 8 characters';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            const data = await login(email, password);
            dispatch(setCredentials(data));
            notifySuccess('Welcome back!');
            navigate('/dashboard');
        } catch (error: any) {
            notifyError(error?.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout brandPanel={<LoginBrandPanel />}>
            <div className="w-full max-w-md">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome back</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Sign in to your account to manage your subscription.
                    </p>
                </div>

                <AuthCard>
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                Email address
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                                    }}
                                    placeholder="you@example.com"
                                    className={`w-full rounded-2xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 ${errors.email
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
                            labelAddon={
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    className="text-xs font-medium text-brand transition hover:text-indigo-700"
                                >
                                    Forgot password?
                                </button>
                            }
                        />

                        {/* Remember me */}
                        <div className="flex items-center gap-2.5">
                            <input
                                id="remember"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="h-4 w-4 cursor-pointer rounded border-slate-300 text-brand accent-brand"
                            />
                            <label htmlFor="remember" className="cursor-pointer select-none text-sm text-slate-600">
                                Remember me for 7 days
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="relative w-full overflow-hidden rounded-2xl bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand/30 transition duration-200 hover:bg-indigo-600 hover:shadow-lg hover:shadow-brand/40 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                'Sign in'
                            )}
                        </button>
                    </form>
                </AuthCard>

                <div className="mt-6 space-y-3 text-center">
                    <p className="text-sm text-slate-500">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-semibold text-brand transition hover:text-indigo-700">
                            Create one free
                        </Link>
                    </p>
                    <p className="text-sm text-slate-400">
                        Admin?{' '}
                        <Link to="/admin/login" className="font-medium text-slate-500 transition hover:text-slate-700">
                            Go to admin portal →
                        </Link>
                    </p>
                    <BackToHome />
                </div>
            </div>
        </AuthLayout>
    );
};

export default LoginPage;
