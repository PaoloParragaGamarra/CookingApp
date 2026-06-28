/**
 * Image Utilities
 * Optimized image handling with lazy loading and quality enhancements
 */

import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for optimized image loading
 * Provides lazy loading, blur-up effect, and error handling
 */
export function useOptimizedImage(src: string, options?: {
    eager?: boolean;
    placeholder?: string;
}) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [currentSrc, setCurrentSrc] = useState(options?.placeholder || '');
    const [prevSrc, setPrevSrc] = useState(src);
    const imgRef = useRef<HTMLImageElement | null>(null);

    // Reset state during render if src changes (React recommended pattern)
    if (src !== prevSrc) {
        setPrevSrc(src);
        setIsLoaded(false);
        setHasError(false);
        setCurrentSrc(options?.placeholder || '');
    }

    useEffect(() => {
        if (!src) return;

        const img = new Image();
        imgRef.current = img;

        img.onload = () => {
            setCurrentSrc(src);
            setIsLoaded(true);
        };

        img.onerror = () => {
            setHasError(true);
        };

        // Add crossorigin for CORS
        img.crossOrigin = 'anonymous';
        img.src = src;

        return () => {
            img.onload = null;
            img.onerror = null;
        };
    }, [src]);

    return { currentSrc, isLoaded, hasError };
}

/**
 * Get optimized image URL
 * TheMealDB images are already high quality, but we can ensure proper loading
 */
export function getOptimizedImageUrl(url: string): string {
    if (!url) return '';

    // TheMealDB images are served at full resolution by default
    // Just ensure HTTPS
    return url.replace('http://', 'https://');
}

/**
 * Get a placeholder color based on image URL (for consistent placeholders)
 */
export function getPlaceholderColor(url: string): string {
    const colors = [
        '#f0fdf4', // green-50
        '#fef2f2', // red-50
        '#fffbeb', // amber-50
        '#f0f9ff', // sky-50
        '#faf5ff', // purple-50
    ];

    // Simple hash based on URL
    let hash = 0;
    for (let i = 0; i < url.length; i++) {
        hash = ((hash << 5) - hash) + url.charCodeAt(i);
        hash = hash & hash;
    }

    return colors[Math.abs(hash) % colors.length] ?? '#C8953C';
}
