import { useContext, useCallback } from 'react';
import { ShoppingContext, type ShoppingContextValue } from './ShoppingContextDef';

export function useShoppingContext(): ShoppingContextValue {
    const context = useContext(ShoppingContext);

    if (context === undefined) {
        throw new Error('useShoppingContext must be used within a ShoppingProvider');
    }

    return context;
}

export function useAddToShoppingList() {
    const { addItem, hasItem } = useShoppingContext();

    return useCallback(
        (
            ingredient: { name: string; measure?: string },
            recipe?: { id: string; name: string }
        ) => {
            if (!hasItem(ingredient.name)) {
                addItem({
                    name: ingredient.name,
                    measure: ingredient.measure,
                    recipeId: recipe?.id,
                    recipeName: recipe?.name,
                });
                return true;
            }
            return false;
        },
        [addItem, hasItem]
    );
}
