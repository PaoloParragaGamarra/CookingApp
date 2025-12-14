/**
 * useCategories Hook
 * Fetches categories from TheMealDB API
 */

import { useState, useEffect } from 'react';
import { mealDbApi } from '../../../services/api';
import type { MealDBCategory } from '../../../services/api';

interface UseCategoriesResult {
    categories: MealDBCategory[];
    categoryNames: string[];
    isLoading: boolean;
    error: Error | null;
}

export function useCategories(): UseCategoriesResult {
    const [categories, setCategories] = useState<MealDBCategory[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setIsLoading(true);
                const data = await mealDbApi.getCategories();
                setCategories(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch categories'));
            } finally {
                setIsLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const categoryNames = categories.map(c => c.strCategory);

    return { categories, categoryNames, isLoading, error };
}

export default useCategories;
