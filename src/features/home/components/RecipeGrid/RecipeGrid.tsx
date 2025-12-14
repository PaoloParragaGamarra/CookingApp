/**
 * RecipeGrid Component
 * Responsive grid of recipe cards with loading skeleton
 */

import { RecipeCardSkeleton } from '../../../../components/ui/Skeleton';
import { RecipeCard, type RecipeCardData } from '../../../recipe/components/RecipeCard';
import styles from './RecipeGrid.module.css';

export interface RecipeGridProps {
    recipes: RecipeCardData[];
    isLoading?: boolean;
    onRecipeClick?: (recipe: RecipeCardData) => void;
    emptyMessage?: string;
}

export function RecipeGrid({
    recipes,
    isLoading = false,
    onRecipeClick,
    emptyMessage = 'No recipes found',
}: RecipeGridProps) {
    if (isLoading) {
        return (
            <div className={styles.grid}>
                {Array.from({ length: 8 }).map((_, i) => (
                    <RecipeCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (recipes.length === 0) {
        return (
            <div className={styles.empty}>
                <span className={styles.emptyIcon}>🍽️</span>
                <p className={styles.emptyText}>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {recipes.map((recipe, index) => (
                <div
                    key={recipe.id}
                    className={styles.gridItem}
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                    <RecipeCard
                        recipe={recipe}
                        onClick={() => onRecipeClick?.(recipe)}
                    />
                </div>
            ))}
        </div>
    );
}

export default RecipeGrid;
