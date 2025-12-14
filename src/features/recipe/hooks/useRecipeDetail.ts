/**
 * useRecipeDetail Hook
 * Fetches full recipe details by ID
 */

import { useState, useEffect, useCallback } from 'react';
import { mealDbApi } from '../../../services/api';
import { transformMealToRecipe, type Recipe } from '../../../types/recipe';

interface UseRecipeDetailResult {
    recipe: Recipe | null;
    isLoading: boolean;
    error: Error | null;
    refetch: () => void;
}

export function useRecipeDetail(recipeId: string | null): UseRecipeDetailResult {
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchRecipe = useCallback(async () => {
        if (!recipeId) {
            setRecipe(null);
            return;
        }

        try {
            setIsLoading(true);
            setError(null);
            const meal = await mealDbApi.getMealById(recipeId);

            if (meal) {
                setRecipe(transformMealToRecipe(meal));
            } else {
                setRecipe(null);
                setError(new Error('Recipe not found'));
            }
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch recipe'));
            setRecipe(null);
        } finally {
            setIsLoading(false);
        }
    }, [recipeId]);

    useEffect(() => {
        fetchRecipe();
    }, [fetchRecipe]);

    return { recipe, isLoading, error, refetch: fetchRecipe };
}

export default useRecipeDetail;
