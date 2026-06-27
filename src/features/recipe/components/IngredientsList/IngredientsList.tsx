/**
 * IngredientsList Component
 * Interactive ingredient list with add-to-cart functionality
 */

import { memo } from 'react';
import { useShoppingContext } from '@/shared/context';
import { Button } from '@/shared/ui/Button';
import { Badge } from '@/shared/ui/Badge';
import type { Ingredient } from '@/types/recipe';
import styles from './IngredientsList.module.css';

// Icons
const PlusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

export interface IngredientsListProps {
    ingredients: Ingredient[];
    recipeId?: string;
    recipeName?: string;
    servings?: number;
}

export const IngredientsList = memo(function IngredientsList({
    ingredients,
    recipeId,
    recipeName,
    servings = 4,
}: IngredientsListProps) {
    const { addItem, hasItem, items } = useShoppingContext();

    const handleAddIngredient = (ingredient: Ingredient) => {
        if (!hasItem(ingredient.name)) {
            addItem({
                name: ingredient.name,
                measure: ingredient.measure,
                recipeId,
                recipeName,
            });
        }
    };

    const handleAddAll = () => {
        ingredients.forEach((ingredient) => {
            if (!hasItem(ingredient.name)) {
                addItem({
                    name: ingredient.name,
                    measure: ingredient.measure,
                    recipeId,
                    recipeName,
                });
            }
        });
    };

    const addedCount = ingredients.filter((i) => hasItem(i.name)).length;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h3 className={styles.title}>Ingredients</h3>
                    <p className={styles.servings}>For {servings} servings</p>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddAll}
                    disabled={addedCount === ingredients.length}
                    leftIcon={addedCount === ingredients.length ? <CheckIcon /> : <PlusIcon />}
                >
                    {addedCount === ingredients.length ? 'All Added' : 'Add All'}
                </Button>
            </div>

            <ul className={styles.list}>
                {ingredients.map((ingredient, index) => {
                    const isAdded = hasItem(ingredient.name);

                    return (
                        <li key={index} className={`${styles.item} ${isAdded ? styles.added : ''}`}>
                            <div className={styles.ingredientInfo}>
                                <span className={styles.ingredientName}>{ingredient.name}</span>
                                {ingredient.measure && (
                                    <Badge variant="default" size="sm">
                                        {ingredient.measure}
                                    </Badge>
                                )}
                            </div>
                            <button
                                className={`${styles.addButton} ${isAdded ? styles.addedButton : ''}`}
                                onClick={() => handleAddIngredient(ingredient)}
                                disabled={isAdded}
                                aria-label={isAdded ? 'Added to list' : `Add ${ingredient.name} to shopping list`}
                            >
                                {isAdded ? <CheckIcon /> : <PlusIcon />}
                            </button>
                        </li>
                    );
                })}
            </ul>

            {items.length > 0 && (
                <p className={styles.cartHint}>
                    {items.length} item{items.length !== 1 ? 's' : ''} in your shopping list
                </p>
            )}
        </div>
    );
});

export default IngredientsList;
