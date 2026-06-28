import { useState, useCallback, useMemo, type ReactNode } from 'react';
import {
    FavoritesContext,
    type FavoriteRecipe,
    type FavoritesContextValue,
} from './FavoritesContextDef';

const FAVORITES_KEY = 'savorly_favorites';

interface FavoritesProviderProps {
    children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
    const [favorites, setFavorites] = useState<FavoriteRecipe[]>(() => {
        try {
            const saved = localStorage.getItem(FAVORITES_KEY);
            return saved ? (JSON.parse(saved) as FavoriteRecipe[]) : [];
        } catch {
            return [];
        }
    });

    const favoriteIds = useMemo(() => new Set(favorites.map(r => r.id)), [favorites]);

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
    }, [persist]);

    const removeFavorite = useCallback((recipeId: string) => {
        setFavorites(prev => {
            const newFavorites = prev.filter(r => r.id !== recipeId);
            persist(newFavorites);
            return newFavorites;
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
        localStorage.removeItem(FAVORITES_KEY);
    }, []);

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
