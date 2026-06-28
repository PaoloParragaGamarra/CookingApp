/**
 * useApi Hook
 * Generic data fetching hook with loading, error, caching, and cancellation
 * Uses AbortController for proper request cleanup (not isMountedRef anti-pattern)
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

    const [state, setState] = useState<UseApiState<T>>(() => {
        // Check cache on initial render for instant data
        if (cacheKey) {
            const cached = cache.get(cacheKey);
            if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
                return {
                    data: cached.data as T,
                    isLoading: false,
                    error: null,
                };
            }
        }
        return {
            data: null,
            isLoading: immediate,
            error: null,
        };
    });

    // Keep fetcher ref up to date without triggering re-fetches
    const fetcherRef = useRef(fetcher);
    useEffect(() => {
        fetcherRef.current = fetcher;
    }, [fetcher]);

    // Track latest AbortController for manual refetch cancellation
    const abortControllerRef = useRef<AbortController | null>(null);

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

        // Cancel any in-flight request from a previous refetch
        abortControllerRef.current?.abort();
        const controller = new AbortController();
        abortControllerRef.current = controller;

        setState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            const data = await fetcherRef.current();

            // Only update state if this request wasn't aborted
            if (!controller.signal.aborted) {
                if (cacheKey) {
                    cache.set(cacheKey, { data, timestamp: Date.now() });
                }
                setState({ data, isLoading: false, error: null });
            }
        } catch (err) {
            if (!controller.signal.aborted) {
                setState({
                    data: null,
                    isLoading: false,
                    error: err instanceof Error ? err : new Error(String(err)),
                });
            }
        }
    }, [cacheKey]);

    const reset = useCallback(() => {
        abortControllerRef.current?.abort();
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
    // AbortController handles cleanup instead of isMountedRef
    useEffect(() => {
        if (!immediate) return;

        const controller = new AbortController();
        abortControllerRef.current = controller;

        const doFetch = async () => {
            // Check cache first
            if (cacheKey) {
                const cached = cache.get(cacheKey);
                if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
                    if (!controller.signal.aborted) {
                        setState({
                            data: cached.data as T,
                            isLoading: false,
                            error: null,
                        });
                    }
                    return;
                }
            }

            setState(prev => ({ ...prev, isLoading: true, error: null }));

            try {
                const data = await fetcherRef.current();

                if (!controller.signal.aborted) {
                    if (cacheKey) {
                        cache.set(cacheKey, { data, timestamp: Date.now() });
                    }
                    setState({ data, isLoading: false, error: null });
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setState({
                        data: null,
                        isLoading: false,
                        error: err instanceof Error ? err : new Error(String(err)),
                    });
                }
            }
        };

        doFetch();

        return () => {
            controller.abort();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps -- dependencies are user-provided external deps
    }, [...dependencies, cacheKey, immediate]);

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
