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

/** Rate limiting: queue-based to support batched requests */
const MIN_REQUEST_INTERVAL = 100; // minimum ms between requests
const REQUEST_TIMEOUT = 10_000; // 10s timeout per request
const MAX_RETRIES = 2;

interface QueuedRequest<T> {
    url: string;
    retries: number;
    resolve: (value: T) => void;
    reject: (reason: unknown) => void;
}

const requestQueue: QueuedRequest<unknown>[] = [];
let isProcessing = false;

async function processQueue(): Promise<void> {
    if (isProcessing) return;
    isProcessing = true;

    while (requestQueue.length > 0) {
        const item = requestQueue.shift();
        if (!item) continue;

        const startTime = Date.now();

        try {
            const result = await executeFetch(item.url, item.retries);
            item.resolve(result);
        } catch (error) {
            item.reject(error);
        }

        const elapsed = Date.now() - startTime;
        const delay = Math.max(0, MIN_REQUEST_INTERVAL - elapsed);
        if (delay > 0) {
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    isProcessing = false;
}

async function executeFetch<T>(url: string, retries: number): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        return response.json();
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            throw new Error('Request timed out');
        }

        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 500));
            return executeFetch<T>(url, retries - 1);
        }

        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
}

/**
 * Fetch wrapper with error handling, rate limiting, timeout, and retry.
 * Uses a queue to dispatch requests with minimum interval while allowing
 * concurrent batch initiation via Promise.all.
 */
async function fetchWithRateLimit<T>(url: string, retries = MAX_RETRIES): Promise<T> {
    return new Promise<T>((resolve, reject) => {
        requestQueue.push({ url, retries, resolve, reject } as QueuedRequest<unknown>);
        processQueue();
    });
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
