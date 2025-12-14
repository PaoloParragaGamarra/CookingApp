/**
 * RecipeCard Component
 * Clickable recipe preview card
 */

import { Card, CardImage, CardContent } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';
import styles from './RecipeCard.module.css';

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

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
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
                    recipe.area && (
                        <Badge variant="primary" size="sm">
                            {recipe.area}
                        </Badge>
                    )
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

export default RecipeCard;
