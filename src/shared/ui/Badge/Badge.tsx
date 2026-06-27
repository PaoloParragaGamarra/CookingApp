/**
 * Badge Component
 * Small label for tags, categories, status
 */

import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    /** Dot indicator */
    dot?: boolean;
}

export function Badge({
    children,
    variant = 'default',
    size = 'md',
    dot = false,
    className = '',
    ...props
}: BadgeProps) {
    const classNames = [
        styles.badge,
        styles[variant],
        styles[size],
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={classNames} {...props}>
            {dot && <span className={styles.dot} />}
            {children}
        </span>
    );
}

export default Badge;
