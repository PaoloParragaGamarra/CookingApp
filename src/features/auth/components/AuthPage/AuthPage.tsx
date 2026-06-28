/**
 * AuthPage Component
 * Premium full-page auth with split-screen design
 */

import { useState } from 'react';
import { useAuth } from '../../context';
import styles from './AuthPage.module.css';

// Icons
const ChefHatIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v2" />
        <path d="M19 9a7 7 0 1 0-14 0c0 1.44.44 2.78 1.19 3.89.73 1.09 1.29 2.33 1.42 3.65a1.98 1.98 0 0 0 1.97 1.76h6.84a1.98 1.98 0 0 0 1.97-1.76c.13-1.32.69-2.56 1.42-3.65A6.97 6.97 0 0 0 19 9Z" />
    </svg>
);

const MailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
);

const LockIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const UserIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const EyeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
);

const ArrowRightIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
);

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
);

const GithubIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
);

export interface AuthPageProps {
    onSuccess?: () => void;
}

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Rate limiting - minimum time between submissions (ms)
const SUBMIT_COOLDOWN = 2000;

export function AuthPage({ onSuccess }: AuthPageProps) {
    const { signIn, signUp, resetPassword } = useAuth();
    const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [lastSubmitTime, setLastSubmitTime] = useState(0);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setError(null);
        setMessage(null);
    };

    // Validate email format
    const validateEmail = (email: string): boolean => {
        return EMAIL_REGEX.test(email.trim());
    };

    // Validate password strength
    const validatePassword = (password: string): string | null => {
        if (password.length < 6) {
            return 'Password must be at least 6 characters';
        }
        if (password.length > 72) {
            return 'Password must be less than 72 characters';
        }
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setMessage(null);

        // Rate limiting check
        const now = Date.now();
        if (now - lastSubmitTime < SUBMIT_COOLDOWN) {
            setError('Please wait before trying again');
            return;
        }

        // Email validation
        if (!validateEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }

        // Password validation (not for reset mode)
        if (mode !== 'reset') {
            const passwordError = validatePassword(password);
            if (passwordError) {
                setError(passwordError);
                return;
            }
        }

        // Name validation for signup
        if (mode === 'signup' && name.trim().length < 2) {
            setError('Please enter your full name');
            return;
        }

        setIsLoading(true);
        setLastSubmitTime(now);

        try {
            if (mode === 'signin') {
                const { error } = await signIn(email.trim(), password);
                if (error) {
                    setError(error.message);
                } else {
                    onSuccess?.();
                }
            } else if (mode === 'signup') {
                const { error } = await signUp(email.trim(), password);
                if (error) {
                    setError(error.message);
                } else {
                    setMessage('Check your email to confirm your account!');
                }
            } else if (mode === 'reset') {
                const { error } = await resetPassword(email.trim());
                if (error) {
                    setError(error.message);
                } else {
                    setMessage('Password reset link sent to your email!');
                }
            }
        } catch {
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const switchMode = (newMode: 'signin' | 'signup' | 'reset') => {
        resetForm();
        setMode(newMode);
    };

    return (
        <div className={styles.container}>
            {/* Background Decorations with Image */}
            <div className={styles.bgDecor}>
                <img
                    src="https://images.unsplash.com/photo-1495195134817-aeb325a55b65?auto=format&fit=crop&w=2000&q=80"
                    alt=""
                    className={styles.bgImage}
                    width="2000" height="1333" loading="lazy" decoding="async"
                />
                <div className={styles.bgOverlay} />
                <div className={styles.bgBlob1} />
                <div className={styles.bgBlob2} />
            </div>

            <div className={styles.card}>
                {/* Left Side - Image */}
                <div className={styles.imageSection}>
                    <img
                        src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80"
                        alt="Delicious food"
                        className={styles.heroImage}
                        width="1000" height="1200" loading="eager" decoding="async"
                    />
                    <div className={styles.imageOverlay}>
                        <div className={styles.brandIcon}>
                            <ChefHatIcon />
                        </div>
                        <h2 className={styles.heroTitle}>Master the Art of Cooking.</h2>
                        <p className={styles.heroSubtitle}>
                            Join thousands of home chefs sharing their passion for food and flavor.
                        </p>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className={styles.formSection}>

                    <div className={styles.formHeader}>
                        <h1 className={styles.formTitle}>
                            {mode === 'signin' && 'Welcome Back'}
                            {mode === 'signup' && 'Create an Account'}
                            {mode === 'reset' && 'Reset Password'}
                        </h1>
                        <p className={styles.formSubtitle}>
                            {mode === 'signin' && 'Enter your details to access your recipes.'}
                            {mode === 'signup' && 'Join our community of food lovers today.'}
                            {mode === 'reset' && 'Enter your email to receive a reset link.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {mode === 'signup' && (
                            <div className={styles.inputGroup}>
                                <label htmlFor="auth-name" className={styles.label}>Full Name</label>
                                <div className={styles.inputWrapper}>
                                    <UserIcon />
                                    <input
                                        id="auth-name"
                                        type="text"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className={styles.input}
                                    />
                                </div>
                            </div>
                        )}

                        <div className={styles.inputGroup}>
                            <label htmlFor="auth-email" className={styles.label}>Email Address</label>
                            <div className={styles.inputWrapper}>
                                <MailIcon />
                                <input
                                    id="auth-email"
                                    type="email"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className={styles.input}
                                />
                            </div>
                        </div>

                        {mode !== 'reset' && (
                            <div className={styles.inputGroup}>
                                <label htmlFor="auth-password" className={styles.label}>Password</label>
                                <div className={styles.inputWrapper}>
                                    <LockIcon />
                                    <input
                                        id="auth-password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className={styles.input}
                                    />
                                    <button
                                        type="button"
                                        className={styles.eyeButton}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>
                        )}

                        {error && <p className={styles.error}>{error}</p>}
                        {message && <p className={styles.success}>{message}</p>}

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className={styles.spinner} />
                            ) : (
                                <>
                                    {mode === 'signin' && 'Sign In'}
                                    {mode === 'signup' && 'Sign Up'}
                                    {mode === 'reset' && 'Send Reset Link'}
                                    <ArrowRightIcon />
                                </>
                            )}
                        </button>
                    </form>

                    {mode !== 'reset' && (
                        <>
                            <div className={styles.divider}>
                                <span>or continue with</span>
                            </div>

                            <div className={styles.socialButtons}>
                                <button type="button" className={styles.socialButton}>
                                    <GoogleIcon /> Google
                                </button>
                                <button type="button" className={styles.socialButton}>
                                    <GithubIcon /> GitHub
                                </button>
                            </div>
                        </>
                    )}

                    <div className={styles.switchMode}>
                        {mode === 'signin' && (
                            <>
                                <button
                                    type="button"
                                    className={styles.forgotLink}
                                    onClick={() => switchMode('reset')}
                                >
                                    Forgot password?
                                </button>
                                <p>
                                    Don't have an account?{' '}
                                    <button type="button" onClick={() => switchMode('signup')}>
                                        Sign Up
                                    </button>
                                </p>
                            </>
                        )}
                        {mode === 'signup' && (
                            <p>
                                Already have an account?{' '}
                                <button type="button" onClick={() => switchMode('signin')}>
                                    Sign In
                                </button>
                            </p>
                        )}
                        {mode === 'reset' && (
                            <p>
                                Remember your password?{' '}
                                <button type="button" onClick={() => switchMode('signin')}>
                                    Sign In
                                </button>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AuthPage;
