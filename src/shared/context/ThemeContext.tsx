/**
 * ThemeContext
 * Global theme state management with React Context
 * Following Single Responsibility and Dependency Inversion Principles
 */

import {
    createContext,
    useContext,
    type ReactNode,
} from 'react';
import { useTheme } from '../hooks/useTheme';
import { THEMES, type Theme } from '../../config/constants';

interface ThemeContextValue {
    theme: Theme;
    isDark: boolean;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
    children: ReactNode;
    /** Optional initial theme override */
    defaultTheme?: Theme;
}

/**
 * Theme Provider Component
 * Wraps app to provide theme state and controls
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
    const themeState = useTheme();

    return (
        <ThemeContext.Provider value={themeState}>
            {children}
        </ThemeContext.Provider>
    );
}

/**
 * Hook to access theme context
 * Must be used within ThemeProvider
 */
export function useThemeContext(): ThemeContextValue {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error('useThemeContext must be used within a ThemeProvider');
    }

    return context;
}

// Re-export for convenience
export { THEMES };
export type { Theme };
