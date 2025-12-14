/**
 * TheMealDB API Service
 * Provides methods for interacting with TheMealDB free recipe API
 * Following Dependency Inversion Principle - high-level modules depend on abstractions
 */

import { endpoints } from './endpoints';
import type {
    MealDBMealsResponse,
    MealDBMealsSimpleResponse,
    MealDBCategoriesResponse,
    MealDBCategoryListResponse,
    MealDBAreaListResponse,
    MealDBMeal,
    MealDBMealSimple,
    MealDBCategory,
} from './types';

/** Rate limiting: track last request time */
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 100; // minimum ms between requests

/**
 * Fetch wrapper with error handling and rate limiting
 */
async function fetchWithRateLimit<T>(url: string): Promise<T> {
    // Simple rate limiting
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;

    if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
        await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest));
    }

    lastRequestTime = Date.now();

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

/**
 * TheMealDB API Service
 */
export const mealDbApi = {
    /**
     * Search meals by name
     * @param name - Search query
     * @returns Array of meals matching the search
     */
    async searchByName(name: string): Promise<MealDBMeal[]> {
        const data = await fetchWithRateLimit<MealDBMealsResponse>(endpoints.searchByName(name));
        return data.meals || [];
    },

    /**
     * Search meals by first letter
     * @param letter - Single letter to search
     */
    async searchByFirstLetter(letter: string): Promise<MealDBMeal[]> {
        const data = await fetchWithRateLimit<MealDBMealsResponse>(endpoints.searchByFirstLetter(letter));
        return data.meals || [];
    },

    /**
     * Get meal details by ID
     * @param id - Meal ID
     */
    async getMealById(id: string): Promise<MealDBMeal | null> {
        const data = await fetchWithRateLimit<MealDBMealsResponse>(endpoints.getMealById(id));
        return data.meals?.[0] || null;
    },

    /**
     * Get a random meal
     */
    async getRandomMeal(): Promise<MealDBMeal | null> {
        const data = await fetchWithRateLimit<MealDBMealsResponse>(endpoints.getRandomMeal());
        return data.meals?.[0] || null;
    },

    /**
     * Get all categories with details
     */
    async getCategories(): Promise<MealDBCategory[]> {
        const data = await fetchWithRateLimit<MealDBCategoriesResponse>(endpoints.getCategories());
        return data.categories || [];
    },

    /**
     * Get category names only
     */
    async listCategories(): Promise<string[]> {
        const data = await fetchWithRateLimit<MealDBCategoryListResponse>(endpoints.listCategories());
        return data.meals?.map(c => c.strCategory) || [];
    },

    /**
     * Get all areas (cuisines)
     */
    async listAreas(): Promise<string[]> {
        const data = await fetchWithRateLimit<MealDBAreaListResponse>(endpoints.listAreas());
        return data.meals?.map(a => a.strArea) || [];
    },

    /**
     * Filter meals by category
     * @param category - Category name
     */
    async filterByCategory(category: string): Promise<MealDBMealSimple[]> {
        const data = await fetchWithRateLimit<MealDBMealsSimpleResponse>(endpoints.filterByCategory(category));
        return data.meals || [];
    },

    /**
     * Filter meals by area/cuisine
     * @param area - Area name
     */
    async filterByArea(area: string): Promise<MealDBMealSimple[]> {
        const data = await fetchWithRateLimit<MealDBMealsSimpleResponse>(endpoints.filterByArea(area));
        return data.meals || [];
    },

    /**
     * Filter meals by ingredient
     * @param ingredient - Ingredient name
     */
    async filterByIngredient(ingredient: string): Promise<MealDBMealSimple[]> {
        const data = await fetchWithRateLimit<MealDBMealsSimpleResponse>(endpoints.filterByIngredient(ingredient));
        return data.meals || [];
    },

    /**
     * Get ingredient image URL
     * @param ingredient - Ingredient name
     * @param size - Image size
     */
    getIngredientImageUrl(ingredient: string, size: 'small' | 'medium' = 'medium'): string {
        return endpoints.getIngredientImage(ingredient, size);
    },
};

export default mealDbApi;
