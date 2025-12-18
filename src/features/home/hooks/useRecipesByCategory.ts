/**
 * useRecipesByCategory Hook
 * Fetches recipes filtered by category
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { mealDbApi } from '../../../services/api';
import type { RecipeCardData } from '../../recipe/components/RecipeCard';

interface UseRecipesByCategoryResult {
    recipes: RecipeCardData[];
    isLoading: boolean;
    error: Error | null;
    refetch: () => void;
}

export function useRecipesByCategory(category: string): UseRecipesByCategoryResult {
    const [recipes, setRecipes] = useState<RecipeCardData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchRecipes = useCallback(async () => {
        if (!category) return;

        try {
            setIsLoading(true);
            setError(null);
            const data = await mealDbApi.filterByCategory(category);

            // Transform API response to RecipeCardData
            const transformedRecipes: RecipeCardData[] = data.map(meal => ({
                id: meal.idMeal,
                name: meal.strMeal,
                thumbnail: meal.strMealThumb,
                category: category,
            }));

            setRecipes(transformedRecipes);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch recipes'));
            setRecipes([]);
        } finally {
            setIsLoading(false);
        }
    }, [category]);

    useEffect(() => {
        fetchRecipes();
    }, [fetchRecipes]);

    // Memoize return value to prevent new object on every render
    return useMemo(() => ({
        recipes,
        isLoading,
        error,
        refetch: fetchRecipes,
    }), [recipes, isLoading, error, fetchRecipes]);
}

export default useRecipesByCategory;

