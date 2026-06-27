/**
 * Card Component
 * Composable card with image, content, header, footer subcomponents
 * Following Composition Pattern
 */

import { forwardRef } from 'react';
import type {
    CardProps,
    CardImageProps,
    CardContentProps,
    CardHeaderProps,
    CardFooterProps,
} from './Card.types';
import styles from './Card.module.css';

export const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            children,
            variant = 'default',
            hoverable = false,
            clickable = false,
            padding = 'none',
            className = '',
            ...props
        },
        ref
    ) => {
        const classNames = [
            styles.card,
            styles[variant],
            hoverable && styles.hoverable,
            clickable && styles.clickable,
            styles[`padding-${padding}`],
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div ref={ref} className={classNames} {...props}>
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

export const CardImage = forwardRef<HTMLDivElement, CardImageProps>(
    ({ src, alt, height = 200, overlay, className = '', style, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={`${styles.cardImage} ${className}`}
                style={{ height: typeof height === 'number' ? `${height}px` : height, ...style }}
                {...props}
            >
                <img src={src} alt={alt} loading="lazy" decoding="async" />
                {overlay && <div className={styles.imageOverlay}>{overlay}</div>}
            </div>
        );
    }
);

CardImage.displayName = 'CardImage';

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
    ({ children, className = '', ...props }, ref) => {
        return (
            <div ref={ref} className={`${styles.cardContent} ${className}`} {...props}>
                {children}
            </div>
        );
    }
);

CardContent.displayName = 'CardContent';

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
    ({ children, className = '', ...props }, ref) => {
        return (
            <div ref={ref} className={`${styles.cardHeader} ${className}`} {...props}>
                {children}
            </div>
        );
    }
);

CardHeader.displayName = 'CardHeader';

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
    ({ children, className = '', ...props }, ref) => {
        return (
            <div ref={ref} className={`${styles.cardFooter} ${className}`} {...props}>
                {children}
            </div>
        );
    }
);

CardFooter.displayName = 'CardFooter';

export default Card;
