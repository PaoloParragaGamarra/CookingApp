/**
 * useOfflineRecipes Hook
 * Save recipes locally for offline access
 */

import { useState, useEffect, useCallback } from 'react';
import type { Recipe } from '../../types/recipe';

const OFFLINE_RECIPES_KEY = 'savorly_offline_recipes';
const MAX_OFFLINE_RECIPES = 20;

interface OfflineRecipesState {
    recipes: Recipe[];
    isOnline: boolean;
}

interface UseOfflineRecipesReturn extends OfflineRecipesState {
    saveRecipe: (recipe: Recipe) => void;
    removeRecipe: (recipeId: string) => void;
    isRecipeSaved: (recipeId: string) => boolean;
    clearAllRecipes: () => void;
}

export function useOfflineRecipes(): UseOfflineRecipesReturn {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isOnline, setIsOnline] = useState(true);

    // Load saved recipes on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(OFFLINE_RECIPES_KEY);
            if (saved) {
                setRecipes(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading offline recipes:', error);
        }
    }, []);

    // Monitor online/offline status
    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        setIsOnline(navigator.onLine);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    // Persist recipes to localStorage
    const persistRecipes = useCallback((newRecipes: Recipe[]) => {
        try {
            localStorage.setItem(OFFLINE_RECIPES_KEY, JSON.stringify(newRecipes));
        } catch (error) {
            console.error('Error saving offline recipes:', error);
        }
    }, []);

    const saveRecipe = useCallback((recipe: Recipe) => {
        setRecipes(prev => {
            // Don't save duplicates
            if (prev.some(r => r.id === recipe.id)) {
                return prev;
            }

            // Limit max recipes
            let newRecipes = [recipe, ...prev];
            if (newRecipes.length > MAX_OFFLINE_RECIPES) {
                newRecipes = newRecipes.slice(0, MAX_OFFLINE_RECIPES);
            }

            persistRecipes(newRecipes);
            return newRecipes;
        });
    }, [persistRecipes]);

    const removeRecipe = useCallback((recipeId: string) => {
        setRecipes(prev => {
            const newRecipes = prev.filter(r => r.id !== recipeId);
            persistRecipes(newRecipes);
            return newRecipes;
        });
    }, [persistRecipes]);

    const isRecipeSaved = useCallback((recipeId: string) => {
        return recipes.some(r => r.id === recipeId);
    }, [recipes]);

    const clearAllRecipes = useCallback(() => {
        setRecipes([]);
        localStorage.removeItem(OFFLINE_RECIPES_KEY);
    }, []);

    return {
        recipes,
        isOnline,
        saveRecipe,
        removeRecipe,
        isRecipeSaved,
        clearAllRecipes,
    };
}

export default useOfflineRecipes;
