/**
 * TheMealDB API Types
 * Based on https://www.themealdb.com/api.php
 */

/** Raw meal data from TheMealDB API */
export interface MealDBMeal {
    idMeal: string;
    strMeal: string;
    strDrinkAlternate: string | null;
    strCategory: string;
    strArea: string;
    strInstructions: string;
    strMealThumb: string;
    strTags: string | null;
    strYoutube: string | null;
    strSource: string | null;
    strImageSource: string | null;
    strCreativeCommonsConfirmed: string | null;
    dateModified: string | null;
    // Ingredients (strIngredient1 through strIngredient20)
    strIngredient1: string | null;
    strIngredient2: string | null;
    strIngredient3: string | null;
    strIngredient4: string | null;
    strIngredient5: string | null;
    strIngredient6: string | null;
    strIngredient7: string | null;
    strIngredient8: string | null;
    strIngredient9: string | null;
    strIngredient10: string | null;
    strIngredient11: string | null;
    strIngredient12: string | null;
    strIngredient13: string | null;
    strIngredient14: string | null;
    strIngredient15: string | null;
    strIngredient16: string | null;
    strIngredient17: string | null;
    strIngredient18: string | null;
    strIngredient19: string | null;
    strIngredient20: string | null;
    // Measures (strMeasure1 through strMeasure20)
    strMeasure1: string | null;
    strMeasure2: string | null;
    strMeasure3: string | null;
    strMeasure4: string | null;
    strMeasure5: string | null;
    strMeasure6: string | null;
    strMeasure7: string | null;
    strMeasure8: string | null;
    strMeasure9: string | null;
    strMeasure10: string | null;
    strMeasure11: string | null;
    strMeasure12: string | null;
    strMeasure13: string | null;
    strMeasure14: string | null;
    strMeasure15: string | null;
    strMeasure16: string | null;
    strMeasure17: string | null;
    strMeasure18: string | null;
    strMeasure19: string | null;
    strMeasure20: string | null;
}

/** Simplified meal for filter results */
export interface MealDBMealSimple {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
}

/** Category from TheMealDB */
export interface MealDBCategory {
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
}

/** Simple category list item */
export interface MealDBCategorySimple {
    strCategory: string;
}

/** Area list item */
export interface MealDBArea {
    strArea: string;
}

/** Ingredient list item */
export interface MealDBIngredient {
    idIngredient: string;
    strIngredient: string;
    strDescription: string | null;
    strType: string | null;
}

/** API Response types */
export interface MealDBMealsResponse {
    meals: MealDBMeal[] | null;
}

export interface MealDBMealsSimpleResponse {
    meals: MealDBMealSimple[] | null;
}

export interface MealDBCategoriesResponse {
    categories: MealDBCategory[];
}

export interface MealDBCategoryListResponse {
    meals: MealDBCategorySimple[];
}

export interface MealDBAreaListResponse {
    meals: MealDBArea[];
}

export interface MealDBIngredientListResponse {
    meals: MealDBIngredient[];
}
