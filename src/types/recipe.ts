/**
 * Recipe Types
 * Transformed/normalized types for use throughout the application
 */

import { stripHtml } from '../shared/utils/sanitize';
import type { MealDBMeal } from '../services/api/types';

/** Ingredient with measure */
export interface Ingredient {
    name: string;
    measure: string;
}

/** Normalized Recipe type for app usage */
export interface Recipe {
    id: string;
    name: string;
    category: string;
    area: string;
    instructions: string;
    thumbnail: string;
    tags: string[];
    youtubeUrl: string | null;
    sourceUrl: string | null;
    ingredients: Ingredient[];
}

/** Recipe card display data */
export interface RecipeCard {
    id: string;
    name: string;
    thumbnail: string;
    category?: string;
    area?: string;
}

/**
 * Transform MealDB API response to normalized Recipe
 */
export function transformMealToRecipe(meal: MealDBMeal): Recipe {
    const ingredients: Ingredient[] = [];

    // Extract ingredients and measures (1-20)
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}` as keyof MealDBMeal] as string | null;
        const measure = meal[`strMeasure${i}` as keyof MealDBMeal] as string | null;

        if (ingredient && ingredient.trim()) {
            ingredients.push({
                name: ingredient.trim(),
                measure: measure?.trim() || '',
            });
        }
    }

    return {
        id: meal.idMeal,
        name: stripHtml(meal.strMeal),
        category: meal.strCategory,
        area: meal.strArea,
        instructions: stripHtml(meal.strInstructions),
        thumbnail: meal.strMealThumb,
        tags: meal.strTags?.split(',').map(t => t.trim()).filter(Boolean) || [],
        youtubeUrl: meal.strYoutube || null,
        sourceUrl: meal.strSource || null,
        ingredients,
    };
}
