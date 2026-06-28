/**
 * useTheme Hook
 * Manages dark/light theme with system preference detection
 */

import { useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS, THEMES, type Theme } from '../../config/constants';

interface UseThemeResult {
    theme: Theme;
    isDark: boolean;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
}

/**
 * Hook for managing application theme
 * Syncs with localStorage and respects system preference
 */
export function useTheme(defaultTheme?: Theme): UseThemeResult {
    const [theme, setThemeValue] = useLocalStorage<Theme>(
        STORAGE_KEYS.THEME,
        defaultTheme ?? getSystemTheme()
    );

    const isDark = theme === THEMES.DARK;

    const setTheme = useCallback(
        (newTheme: Theme) => {
            setThemeValue(newTheme);
        },
        [setThemeValue]
    );

    const toggleTheme = useCallback(() => {
        setThemeValue(prev => (prev === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK));
    }, [setThemeValue]);

    // Apply theme to document
    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute('data-theme', theme);

        // Also update meta theme-color for mobile browsers
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute(
                'content',
                theme === THEMES.DARK ? '#030712' : '#ffffff'
            );
        }
    }, [theme]);

    // Listen for system preference changes
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleChange = (e: MediaQueryListEvent) => {
            // Only update if user hasn't explicitly set a preference
            const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
            if (!storedTheme) {
                setThemeValue(e.matches ? THEMES.DARK : THEMES.LIGHT);
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [setThemeValue]);

    return {
        theme,
        isDark,
        toggleTheme,
        setTheme,
    };
}

/**
 * Get system theme preference
 */
function getSystemTheme(): Theme {
    if (typeof window === 'undefined') return THEMES.LIGHT;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? THEMES.DARK
        : THEMES.LIGHT;
}

export default useTheme;
