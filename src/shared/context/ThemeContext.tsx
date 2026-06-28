import { type ReactNode } from 'react';
import { useTheme } from '../hooks/useTheme';
import { ThemeContext } from './ThemeContextDef';
import { type Theme, THEMES } from '../../config/constants';

interface ThemeProviderProps {
    children: ReactNode;
    defaultTheme?: Theme;
}

export function ThemeProvider({ children, defaultTheme = THEMES.LIGHT }: ThemeProviderProps) {
    const themeState = useTheme(defaultTheme);

    return (
        <ThemeContext.Provider value={themeState}>
            {children}
        </ThemeContext.Provider>
    );
}
