/**
 * AuthForm Component
 * Combined SignIn/SignUp form with toggle
 */

import { useState } from 'react';
import { useAuth } from '../../context';
import { Button } from '../../../../components/ui/Button';
import { Input } from '../../../../components/ui/Input';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '../../../../components/ui/Modal';
import styles from './AuthForm.module.css';

// Icons
const MailIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);

const LockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

export interface AuthFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void;
    defaultMode?: 'signin' | 'signup';
}

export function AuthForm({
    isOpen,
    onClose,
    onSuccess,
    defaultMode = 'signin',
}: AuthFormProps) {
    const { signIn, signUp, resetPassword } = useAuth();
    const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>(defaultMode);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const resetForm = () => {
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setError(null);
        setMessage(null);
    };

    const handleClose = () => {
        resetForm();
        setMode(defaultMode);
        onClose();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setMessage(null);

        if (mode === 'signup' && password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6 && mode !== 'reset') {
            setError('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);

        try {
            if (mode === 'signin') {
                const { error } = await signIn(email, password);
                if (error) {
                    setError(error.message);
                } else {
                    onSuccess?.();
                    handleClose();
                }
            } else if (mode === 'signup') {
                const { error } = await signUp(email, password);
                if (error) {
                    setError(error.message);
                } else {
                    setMessage('Check your email to confirm your account!');
                }
            } else if (mode === 'reset') {
                const { error } = await resetPassword(email);
                if (error) {
                    setError(error.message);
                } else {
                    setMessage('Password reset link sent to your email!');
                }
            }
        } finally {
            setIsLoading(false);
        }
    };

    const getTitle = () => {
        switch (mode) {
            case 'signup': return 'Create Account';
            case 'reset': return 'Reset Password';
            default: return 'Welcome Back';
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title={getTitle()} size="sm">
            <form onSubmit={handleSubmit}>
                <ModalHeader onClose={handleClose}>{getTitle()}</ModalHeader>

                <ModalBody>
                    <div className={styles.form}>
                        <Input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            leftIcon={<MailIcon />}
                            fullWidth
                            required
                        />

                        {mode !== 'reset' && (
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                leftIcon={<LockIcon />}
                                fullWidth
                                required
                            />
                        )}

                        {mode === 'signup' && (
                            <Input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                leftIcon={<LockIcon />}
                                fullWidth
                                required
                            />
                        )}

                        {error && <p className={styles.error}>{error}</p>}
                        {message && <p className={styles.success}>{message}</p>}
                    </div>
                </ModalBody>

                <ModalFooter>
                    <div className={styles.footer}>
                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            isLoading={isLoading}
                        >
                            {mode === 'signin' && 'Sign In'}
                            {mode === 'signup' && 'Create Account'}
                            {mode === 'reset' && 'Send Reset Link'}
                        </Button>

                        <div className={styles.links}>
                            {mode === 'signin' && (
                                <>
                                    <button
                                        type="button"
                                        className={styles.link}
                                        onClick={() => { resetForm(); setMode('reset'); }}
                                    >
                                        Forgot password?
                                    </button>
                                    <span className={styles.divider}>•</span>
                                    <button
                                        type="button"
                                        className={styles.link}
                                        onClick={() => { resetForm(); setMode('signup'); }}
                                    >
                                        Create account
                                    </button>
                                </>
                            )}
                            {mode === 'signup' && (
                                <button
                                    type="button"
                                    className={styles.link}
                                    onClick={() => { resetForm(); setMode('signin'); }}
                                >
                                    Already have an account? Sign in
                                </button>
                            )}
                            {mode === 'reset' && (
                                <button
                                    type="button"
                                    className={styles.link}
                                    onClick={() => { resetForm(); setMode('signin'); }}
                                >
                                    Back to sign in
                                </button>
                            )}
                        </div>
                    </div>
                </ModalFooter>
            </form>
        </Modal>
    );
}

export default AuthForm;
