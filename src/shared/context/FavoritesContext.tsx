/**
 * FavoritesContext
 * Manages user's favorite/saved recipes with localStorage persistence
 */

import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';

// Types
export interface FavoriteRecipe {
    id: string;
    name: string;
    image: string;
    category: string;
    area: string;
    savedAt: number;
}

interface FavoritesContextValue {
    favorites: FavoriteRecipe[];
    favoriteIds: Set<string>;
    addFavorite: (recipe: FavoriteRecipe) => void;
    removeFavorite: (recipeId: string) => void;
    toggleFavorite: (recipe: FavoriteRecipe) => void;
    isFavorite: (recipeId: string) => boolean;
    clearFavorites: () => void;
    favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

const FAVORITES_KEY = 'savorly_favorites';

interface FavoritesProviderProps {
    children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
    const [favorites, setFavorites] = useState<FavoriteRecipe[]>([]);
    const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(FAVORITES_KEY);
            if (saved) {
                const parsed = JSON.parse(saved) as FavoriteRecipe[];
                setFavorites(parsed);
                setFavoriteIds(new Set(parsed.map(r => r.id)));
            }
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
    }, []);

    // Persist to localStorage
    const persist = useCallback((items: FavoriteRecipe[]) => {
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
        } catch (error) {
            console.error('Error saving favorites:', error);
        }
    }, []);

    const addFavorite = useCallback((recipe: FavoriteRecipe) => {
        setFavorites(prev => {
            if (prev.some(r => r.id === recipe.id)) return prev;
            const newFavorites = [{ ...recipe, savedAt: Date.now() }, ...prev];
            persist(newFavorites);
            return newFavorites;
        });
        setFavoriteIds(prev => new Set(prev).add(recipe.id));
    }, [persist]);

    const removeFavorite = useCallback((recipeId: string) => {
        setFavorites(prev => {
            const newFavorites = prev.filter(r => r.id !== recipeId);
            persist(newFavorites);
            return newFavorites;
        });
        setFavoriteIds(prev => {
            const next = new Set(prev);
            next.delete(recipeId);
            return next;
        });
    }, [persist]);

    const toggleFavorite = useCallback((recipe: FavoriteRecipe) => {
        if (favoriteIds.has(recipe.id)) {
            removeFavorite(recipe.id);
        } else {
            addFavorite(recipe);
        }
    }, [favoriteIds, addFavorite, removeFavorite]);

    const isFavorite = useCallback((recipeId: string) => {
        return favoriteIds.has(recipeId);
    }, [favoriteIds]);

    const clearFavorites = useCallback(() => {
        setFavorites([]);
        setFavoriteIds(new Set());
        localStorage.removeItem(FAVORITES_KEY);
    }, []);

    // Memoize context value to prevent unnecessary re-renders
    const value = useMemo<FavoritesContextValue>(() => ({
        favorites,
        favoriteIds,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        favoritesCount: favorites.length,
    }), [favorites, favoriteIds, addFavorite, removeFavorite, toggleFavorite, isFavorite, clearFavorites]);

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites(): FavoritesContextValue {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
}

export default FavoritesContext;
