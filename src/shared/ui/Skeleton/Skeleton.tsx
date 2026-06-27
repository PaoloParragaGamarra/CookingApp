/**
 * Skeleton Component
 * Loading placeholder with shimmer effect
 */

import { memo, type HTMLAttributes } from 'react';
import styles from './Skeleton.module.css';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    /** Width */
    width?: string | number;
    /** Height */
    height?: string | number;
    /** Border radius */
    radius?: 'sm' | 'md' | 'lg' | 'full';
    /** Variant */
    variant?: 'text' | 'circular' | 'rectangular';
}

export const Skeleton = memo(function Skeleton({
    width,
    height,
    radius = 'md',
    variant = 'rectangular',
    className = '',
    style,
    ...props
}: SkeletonProps) {
    const classNames = [
        styles.skeleton,
        styles[radius],
        styles[variant],
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div
            className={classNames}
            style={{
                width: typeof width === 'number' ? `${width}px` : width,
                height: typeof height === 'number' ? `${height}px` : height,
                ...style,
            }}
            {...props}
        />
    );
});

/** Recipe Card Skeleton */
export const RecipeCardSkeleton = memo(function RecipeCardSkeleton() {
    return (
        <div className={styles.cardSkeleton}>
            <Skeleton height={200} radius="lg" />
            <div className={styles.cardContent}>
                <Skeleton height={24} width="80%" />
                <Skeleton height={16} width="60%" />
                <div className={styles.cardMeta}>
                    <Skeleton height={28} width={70} radius="sm" />
                    <Skeleton height={28} width={70} radius="sm" />
                </div>
            </div>
        </div>
    );
});

export default Skeleton;
