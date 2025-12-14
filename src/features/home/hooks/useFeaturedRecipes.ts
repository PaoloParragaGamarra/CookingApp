/**
 * useFeaturedRecipes Hook
 * Fetches random featured recipes for carousel
 */

import { useState, useEffect } from 'react';
import { mealDbApi } from '../../../services/api';
import type { CarouselSlide } from '../components/HeroCarousel';

interface UseFeaturedRecipesResult {
    slides: CarouselSlide[];
    isLoading: boolean;
    error: Error | null;
}

export function useFeaturedRecipes(count: number = 5): UseFeaturedRecipesResult {
    const [slides, setSlides] = useState<CarouselSlide[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                setIsLoading(true);

                // Fetch multiple random meals
                const promises = Array.from({ length: count }, () => mealDbApi.getRandomMeal());
                const results = await Promise.all(promises);

                const featuredSlides: CarouselSlide[] = results
                    .filter((meal): meal is NonNullable<typeof meal> => meal !== null)
                    .map((meal) => ({
                        id: meal.idMeal,
                        title: meal.strMeal,
                        subtitle: meal.strCategory,
                        image: meal.strMealThumb,
                    }));

                setSlides(featuredSlides);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch featured recipes'));
            } finally {
                setIsLoading(false);
            }
        };

        fetchFeatured();
    }, [count]);

    return { slides, isLoading, error };
}

export default useFeaturedRecipes;
