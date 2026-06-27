/**
 * Card Component Types
 */

import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant = 'default' | 'elevated' | 'outlined';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    /** Card content */
    children: ReactNode;
    /** Visual variant */
    variant?: CardVariant;
    /** Hover effect */
    hoverable?: boolean;
    /** Clickable card */
    clickable?: boolean;
    /** Padding size */
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

export interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
    /** Image source */
    src: string;
    /** Alt text */
    alt: string;
    /** Image height */
    height?: string | number;
    /** Overlay content */
    overlay?: ReactNode;
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}
