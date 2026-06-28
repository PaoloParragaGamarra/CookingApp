import { useContext } from 'react';
import { ThemeContext, type ThemeContextValue } from './ThemeContextDef';

export function useThemeContext(): ThemeContextValue {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error('useThemeContext must be used within a ThemeProvider');
    }

    return context;
}
