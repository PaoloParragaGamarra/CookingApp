/**
 * RecipeCard Component
 * Clickable recipe preview card with favorite button
 * Memoized to prevent unnecessary re-renders
 */

import { memo, useCallback } from 'react';
import { Card, CardImage, CardContent } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';
import { useFavorites } from '../../../../context';
import styles from './RecipeCard.module.css';

// Heart Icon
const HeartIcon = ({ filled }: { filled: boolean }) => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
    >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

export interface RecipeCardData {
    id: string;
    name: string;
    thumbnail: string;
    category?: string;
    area?: string;
}

export interface RecipeCardProps {
    recipe: RecipeCardData;
    onClick?: () => void;
}

function RecipeCardComponent({ recipe, onClick }: RecipeCardProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const isFav = isFavorite(recipe.id);

    const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        toggleFavorite({
            id: recipe.id,
            name: recipe.name,
            image: recipe.thumbnail,
            category: recipe.category || '',
            area: recipe.area || '',
            savedAt: Date.now(),
        });
    }, [recipe.id, recipe.name, recipe.thumbnail, recipe.category, recipe.area, toggleFavorite]);

    return (
        <Card
            hoverable
            clickable
            variant="default"
            className={styles.card}
            onClick={onClick}
        >
            <CardImage
                src={recipe.thumbnail}
                alt={recipe.name}
                height={200}
                overlay={
                    <>
                        {recipe.area && (
                            <Badge variant="primary" size="sm">
                                {recipe.area}
                            </Badge>
                        )}
                        <button
                            className={`${styles.favoriteButton} ${isFav ? styles.favorited : ''}`}
                            onClick={handleFavoriteClick}
                            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                        >
                            <HeartIcon filled={isFav} />
                        </button>
                    </>
                }
            />
            <CardContent className={styles.content}>
                <h3 className={styles.title}>{recipe.name}</h3>
                {recipe.category && (
                    <span className={styles.category}>{recipe.category}</span>
                )}
            </CardContent>
        </Card>
    );
}

// Memoized export to prevent re-renders when parent updates
export const RecipeCard = memo(RecipeCardComponent);

export default RecipeCard;

