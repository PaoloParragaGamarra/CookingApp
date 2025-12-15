/**
 * LoadingSpinner Component
 * Full-page or inline loading indicator
 */

import styles from './LoadingSpinner.module.css';

export interface LoadingSpinnerProps {
    /** Full page spinner */
    fullPage?: boolean;
    /** Loading message */
    message?: string;
    /** Size */
    size?: 'sm' | 'md' | 'lg';
}

export function LoadingSpinner({
    fullPage = false,
    message,
    size = 'md',
}: LoadingSpinnerProps) {
    const content = (
        <div className={`${styles.container} ${styles[size]}`}>
            <div className={styles.spinner}>
                <div className={styles.dot} />
                <div className={styles.dot} />
                <div className={styles.dot} />
            </div>
            {message && <p className={styles.message}>{message}</p>}
        </div>
    );

    if (fullPage) {
        return <div className={styles.fullPage}>{content}</div>;
    }

    return content;
}

export default LoadingSpinner;
