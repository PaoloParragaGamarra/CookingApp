/**
 * TheMealDB API Endpoints Configuration
 * https://www.themealdb.com/api.php
 */

// Using test API key "1" for development (free tier)
// For production, use a paid API key from environment variables
const API_KEY = import.meta.env.VITE_MEALDB_API_KEY || '1';
const BASE_URL = `https://www.themealdb.com/api/json/v1/${API_KEY}`;

export const endpoints = {
    // Search
    searchByName: (name: string) => `${BASE_URL}/search.php?s=${encodeURIComponent(name)}`,
    searchByFirstLetter: (letter: string) => `${BASE_URL}/search.php?f=${letter}`,

    // Lookup
    getMealById: (id: string) => `${BASE_URL}/lookup.php?i=${id}`,
    getRandomMeal: () => `${BASE_URL}/random.php`,

    // Categories
    getCategories: () => `${BASE_URL}/categories.php`,
    listCategories: () => `${BASE_URL}/list.php?c=list`,

    // Areas
    listAreas: () => `${BASE_URL}/list.php?a=list`,

    // Ingredients
    listIngredients: () => `${BASE_URL}/list.php?i=list`,

    // Filter
    filterByCategory: (category: string) => `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
    filterByArea: (area: string) => `${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`,
    filterByIngredient: (ingredient: string) => `${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`,

    // Images
    getIngredientImage: (ingredient: string, size: 'small' | 'medium' = 'medium') => {
        const suffix = size === 'small' ? '-Small' : '';
        return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredient)}${suffix}.png`;
    },
} as const;
