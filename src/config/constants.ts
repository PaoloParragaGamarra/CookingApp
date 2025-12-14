/**
 * Application Constants
 */

/** App metadata */
export const APP_NAME = 'HomeChef';
export const APP_DESCRIPTION = 'Discover delicious recipes from around the world';

/** Default categories to display */
export const DEFAULT_CATEGORIES = [
    'Beef',
    'Chicken',
    'Dessert',
    'Lamb',
    'Pasta',
    'Pork',
    'Seafood',
    'Vegetarian',
    'Breakfast',
    'Starter',
] as const;

/** Theme options */
export const THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
} as const;

export type Theme = typeof THEMES[keyof typeof THEMES];

/** LocalStorage keys */
export const STORAGE_KEYS = {
    THEME: 'homechef-theme',
    SHOPPING_LIST: 'homechef-shopping-list',
    AUTH_TOKEN: 'homechef-auth-token',
} as const;

/** Pagination */
export const ITEMS_PER_PAGE = 12;

/** Animation durations in ms */
export const ANIMATION = {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
} as const;

/** Breakpoints */
export const BREAKPOINTS = {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    '2XL': 1536,
} as const;
