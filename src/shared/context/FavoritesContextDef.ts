import { createContext } from 'react';

export interface FavoriteRecipe {
    id: string;
    name: string;
    image: string;
    category: string;
    area: string;
    savedAt: number;
}

export interface FavoritesContextValue {
    favorites: FavoriteRecipe[];
    favoriteIds: Set<string>;
    addFavorite: (recipe: FavoriteRecipe) => void;
    removeFavorite: (recipeId: string) => void;
    toggleFavorite: (recipe: FavoriteRecipe) => void;
    isFavorite: (recipeId: string) => boolean;
    clearFavorites: () => void;
    favoritesCount: number;
}

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);
