/**
 * useApi Hook
 * Generic data fetching hook with loading, error, and refetch capabilities
 * Following DRY and Single Responsibility Principle
 */

import { useState, useEffect, useCallback, useRef } from 'react';

interface UseApiState<T> {
    data: T | null;
    isLoading: boolean;
    error: Error | null;
}

interface UseApiResult<T> extends UseApiState<T> {
    refetch: () => Promise<void>;
    reset: () => void;
}

interface UseApiOptions {
    /** Whether to fetch immediately on mount */
    immediate?: boolean;
    /** Cache key for deduplication (optional) */
    cacheKey?: string;
}

// Simple in-memory cache
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/**
 * Generic hook for API data fetching
 * @param fetcher - Async function that returns data
 * @param dependencies - Array of dependencies that trigger refetch
 * @param options - Configuration options
 */
export function useApi<T>(
    fetcher: () => Promise<T>,
    dependencies: unknown[] = [],
    options: UseApiOptions = {}
): UseApiResult<T> {
    const { immediate = true, cacheKey } = options;

    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        isLoading: immediate,
        error: null,
    });

    // Track if component is mounted to prevent state updates after unmount
    const isMountedRef = useRef(true);
    const fetcherRef = useRef(fetcher);

    // Update fetcher ref when it changes
    useEffect(() => {
        fetcherRef.current = fetcher;
    }, [fetcher]);

    const fetchData = useCallback(async () => {
        // Check cache first
        if (cacheKey) {
            const cached = cache.get(cacheKey);
            if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
                setState({
                    data: cached.data as T,
                    isLoading: false,
                    error: null,
                });
                return;
            }
        }

        setState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            const data = await fetcherRef.current();

            if (!isMountedRef.current) return;

            // Update cache
            if (cacheKey) {
                cache.set(cacheKey, { data, timestamp: Date.now() });
            }

            setState({
                data,
                isLoading: false,
                error: null,
            });
        } catch (err) {
            if (!isMountedRef.current) return;

            setState({
                data: null,
                isLoading: false,
                error: err instanceof Error ? err : new Error(String(err)),
            });
        }
    }, [cacheKey]);

    const reset = useCallback(() => {
        setState({
            data: null,
            isLoading: false,
            error: null,
        });
        if (cacheKey) {
            cache.delete(cacheKey);
        }
    }, [cacheKey]);

    // Fetch on mount and when dependencies change
    useEffect(() => {
        isMountedRef.current = true;

        if (immediate) {
            fetchData();
        }

        return () => {
            isMountedRef.current = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [...dependencies, immediate]);

    return {
        ...state,
        refetch: fetchData,
        reset,
    };
}

/**
 * Clear the entire cache or a specific key
 */
export function clearApiCache(key?: string): void {
    if (key) {
        cache.delete(key);
    } else {
        cache.clear();
    }
}

export default useApi;
