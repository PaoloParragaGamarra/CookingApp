/**
 * OfflineIndicator Component
 * Shows connection status and offline recipe count
 */

import { useState, useEffect } from 'react';
import styles from './OfflineIndicator.module.css';

const WifiOffIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 20h.01" />
        <path d="M8.5 16.429a5 5 0 0 1 7 0" />
        <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
        <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
        <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
        <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
        <path d="m2 2 20 20" />
    </svg>
);

const WifiIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 20h.01" />
        <path d="M2 8.82a15 15 0 0 1 20 0" />
        <path d="M5 12.859a10 10 0 0 1 14 0" />
        <path d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
);

export interface OfflineIndicatorProps {
    savedRecipesCount?: number;
}

export function OfflineIndicator({ savedRecipesCount = 0 }: OfflineIndicatorProps) {
    const [isOnline, setIsOnline] = useState(true);
    const [showReconnected, setShowReconnected] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            setShowReconnected(true);
            setTimeout(() => setShowReconnected(false), 3000);
        };
        const handleOffline = () => setIsOnline(false);

        setIsOnline(navigator.onLine);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    // Don't show anything when online and not recently reconnected
    if (isOnline && !showReconnected) {
        return null;
    }

    return (
        <div className={`${styles.indicator} ${isOnline ? styles.online : styles.offline}`}>
            {isOnline ? <WifiIcon /> : <WifiOffIcon />}
            <span>
                {isOnline
                    ? 'Back online!'
                    : `Offline${savedRecipesCount > 0 ? ` • ${savedRecipesCount} saved recipes` : ''}`
                }
            </span>
        </div>
    );
}

export default OfflineIndicator;
