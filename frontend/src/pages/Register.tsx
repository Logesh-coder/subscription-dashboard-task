import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { register } from '../api/auth.api';
import { AuthCard, AuthLayout, BackToHome, BrandFeatureList } from '../components/auth/AuthLayout';
import { useToast } from '../components/common/ToastProvider';
import { FieldError } from '../components/shared/FieldError';
import { PasswordInput } from '../components/shared/PasswordInput';
import { setCredentials } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

// ─── Brand panel content ───────────────────────────────────────────────────────
const RegisterBrandPanel = () => (
    <div className="space-y-8">
        <div>
            <h2 className="text-4xl font-extrabold leading-tight text-white">
                Join thousands managing smarter subscriptions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
                Create your free account in seconds and start tracking every subscription plan you own — no credit card needed.
            </p>
        </div>

        <BrandFeatureList
            items={[
                'Free to sign up, no card required',
                'Choose from 4 flexible plans',
                'Track active subscriptions in real time',
                'Secure and private — your data stays yours',
            ]}
        />

        {/* Plan preview strip */}
        <div className="flex gap-2">
            {['Starter', 'Growth', 'Premium', 'Enterprise'].map((label, i) => (
                <div
                    key={label}
                    className={`flex-1 rounded-xl border py-3 text-center text-xs font-semibold ${
                        i === 1
                            ? 'border-brand bg-brand text-white'
                            : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                >
                    {label}
                </div>
            ))}
        </div>
    </div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────
const RegisterPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { notifyError, notifySuccess } = useToast();
    const { user } = useAppSelector((state) => state.auth);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{
        name?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
    }>({});

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    const validate = () => {
        const next: typeof errors = {};
        if (!name.trim()) next.name = 'Full name is required';
        else if (name.trim().length < 2) next.name = 'Name must be at least 2 characters';
        if (!email) next.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) next.email = 'Enter a valid email address';
        if (!password) next.password = 'Password is required';
        else if (password.length < 8) next.password = 'Password must be at least 8 characters';
        if (!confirmPassword) next.confirmPassword = 'Please confirm your password';
        else if (password !== confirmPassword) next.confirmPassword = 'Passwords do not match';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            const data = await register(name.trim(), email, password);
            dispatch(setCredentials(data));
            notifySuccess("Account created! Let's pick a plan.");
            navigate('/plans');
        } catch (error: any) {
            notifyError(error?.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const fieldBase =
        'w-full rounded-2xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2';
    const fieldOk = 'border-slate-200 focus:border-brand focus:ring-brand/20';
    const fieldErr = 'border-red-300 focus:border-red-400 focus:ring-red-100';

    return (
        <AuthLayout brandPanel={<RegisterBrandPanel />}>
            <div className="w-full max-w-md">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Create your account</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Get started in under a minute. No credit card required.
                    </p>
                </div>

                <AuthCard>
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        {/* Full name */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">Full name</label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                                    }}
                                    placeholder="Jane Smith"
                                    className={`${fieldBase} ${errors.name ? fieldErr : fieldOk}`}
                                />
                            </div>
                            {errors.name && <FieldError msg={errors.name} />}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">Email address</label>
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
                                    className={`${fieldBase} ${errors.email ? fieldErr : fieldOk}`}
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
                            placeholder="Min. 8 characters"
                            error={errors.password}
                        />

                        {/* Confirm password */}
                        <PasswordInput
                            label="Confirm password"
                            value={confirmPassword}
                            onChange={(v) => {
                                setConfirmPassword(v);
                                if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined }));
                            }}
                            placeholder="Repeat your password"
                            error={errors.confirmPassword}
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
                                    Creating account...
                                </span>
                            ) : (
                                'Create account'
                            )}
                        </button>
                    </form>
                </AuthCard>

                <div className="mt-6 space-y-3 text-center">
                    <p className="text-sm text-slate-500">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-brand transition hover:text-indigo-700">
                            Sign in
                        </Link>
                    </p>
                    <BackToHome />
                </div>
            </div>
        </AuthLayout>
    );
};

export default RegisterPage;
