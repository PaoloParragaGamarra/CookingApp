/**
 * useRecipesByCategory Hook
 * Fetches recipes filtered by category via shared useApi hook
 */

import { useCallback, useMemo } from 'react';
import { useApi } from '../../../shared/hooks';
import { mealDbApi } from '../../../services/api';
import type { MealDBMealSimple } from '../../../services/api';
import type { RecipeCardData } from '../../recipe/components/RecipeCard';

interface UseRecipesByCategoryResult {
    recipes: RecipeCardData[];
    isLoading: boolean;
    error: Error | null;
    refetch: () => void;
}

function transformRecipes(data: MealDBMealSimple[] | null, category: string): RecipeCardData[] {
    return (data ?? []).map(meal => ({
        id: meal.idMeal,
        name: meal.strMeal,
        thumbnail: meal.strMealThumb,
        category,
    }));
}

export function useRecipesByCategory(category: string): UseRecipesByCategoryResult {
    const fetcher = useCallback(
        () => mealDbApi.filterByCategory(category),
        [category]
    );

    const { data, isLoading, error, refetch } = useApi<MealDBMealSimple[]>(
        fetcher,
        [category],
        { cacheKey: `category-${category}`, immediate: !!category }
    );

    const recipes = useMemo(
        () => transformRecipes(data, category),
        [data, category]
    );

    return useMemo(() => ({
        recipes,
        isLoading,
        error,
        refetch,
    }), [recipes, isLoading, error, refetch]);
}

export default useRecipesByCategory;

