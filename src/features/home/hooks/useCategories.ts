/**
 * useCategories Hook
 * Fetches categories from TheMealDB API via shared useApi hook
 */

import { useMemo } from 'react';
import { useApi } from '../../../shared/hooks';
import { mealDbApi } from '../../../services/api';
import type { MealDBCategory } from '../../../services/api';

interface UseCategoriesResult {
    categories: MealDBCategory[];
    categoryNames: string[];
    isLoading: boolean;
    error: Error | null;
}

export function useCategories(): UseCategoriesResult {
    const { data, isLoading, error } = useApi<MealDBCategory[]>(
        () => mealDbApi.getCategories(),
        [],
        { cacheKey: 'categories' }
    );

    const categoryNames = useMemo(() => (data ?? []).map(c => c.strCategory), [data]);

    return { categories: data ?? [], categoryNames, isLoading, error };
}

export default useCategories;
