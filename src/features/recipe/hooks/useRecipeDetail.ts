/**
 * useRecipeDetail Hook
 * Fetches full recipe details by ID via shared useApi hook
 */

import { useCallback, useMemo } from 'react';
import { useApi } from '../../../shared/hooks';
import { mealDbApi } from '../../../services/api';
import type { MealDBMeal } from '../../../services/api';
import { transformMealToRecipe, type Recipe } from '../../../types/recipe';

interface UseRecipeDetailResult {
    recipe: Recipe | null;
    isLoading: boolean;
    error: Error | null;
    refetch: () => void;
}

export function useRecipeDetail(recipeId: string | null): UseRecipeDetailResult {
    const fetcher = useCallback(
        () => mealDbApi.getMealById(recipeId!),
        [recipeId]
    );

    const { data: meal, isLoading, error, refetch } = useApi<MealDBMeal | null>(
        fetcher,
        [recipeId],
        { cacheKey: recipeId ? `recipe-${recipeId}` : undefined, immediate: !!recipeId }
    );

    const recipe = useMemo(() => (meal ? transformMealToRecipe(meal) : null), [meal]);

    return useMemo(() => ({
        recipe,
        isLoading,
        error,
        refetch,
    }), [recipe, isLoading, error, refetch]);
}

export default useRecipeDetail;
