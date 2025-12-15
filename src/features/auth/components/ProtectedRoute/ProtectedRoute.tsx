/**
 * ProtectedRoute Component
 * Wrapper that requires authentication
 */

import { type ReactNode } from 'react';
import { useAuth } from '../../context';
import { Button } from '../../../../components/ui/Button';
import styles from './ProtectedRoute.module.css';

export interface ProtectedRouteProps {
    children: ReactNode;
    fallback?: ReactNode;
    onAuthRequired?: () => void;
}

export function ProtectedRoute({
    children,
    fallback,
    onAuthRequired,
}: ProtectedRouteProps) {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner} />
                <p>Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        if (fallback) {
            return <>{fallback}</>;
        }

        return (
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.icon}>🔒</span>
                    <h2 className={styles.title}>Sign in required</h2>
                    <p className={styles.description}>
                        Please sign in to access this content
                    </p>
                    {onAuthRequired && (
                        <Button variant="primary" onClick={onAuthRequired}>
                            Sign In
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return <>{children}</>;
}

export default ProtectedRoute;
