/**
 * useFeaturedRecipes Hook
 * Fetches featured recipes for carousel using a single search-by-letter request
 * instead of multiple sequential random-meal calls (avoids rate-limiter serialization)
 */

import { useMemo } from 'react';
import { useApi } from '../../../shared/hooks';
import { mealDbApi } from '../../../services/api';
import type { CarouselSlide } from '../components/HeroCarousel';

interface UseFeaturedRecipesResult {
    slides: CarouselSlide[];
    isLoading: boolean;
    error: Error | null;
}

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

function shuffleAndPick<T>(items: T[], count: number): T[] {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

export function useFeaturedRecipes(count: number = 5): UseFeaturedRecipesResult {
    const { data: meals, isLoading, error } = useApi(
        async () => {
            const letter = LETTERS[Math.floor(Math.random() * 26)]!;
            const allMeals = await mealDbApi.searchByFirstLetter(letter);
            return shuffleAndPick(allMeals, count);
        },
        [count],
        { cacheKey: 'featured' }
    );

    const slides = useMemo<CarouselSlide[]>(
        () => (meals ?? [])
            .filter((meal): meal is NonNullable<typeof meal> => meal !== null)
            .map((meal) => ({
                id: meal.idMeal,
                title: meal.strMeal,
                subtitle: meal.strCategory,
                image: meal.strMealThumb,
            })),
        [meals]
    );

    return { slides, isLoading, error };
}

export default useFeaturedRecipes;
