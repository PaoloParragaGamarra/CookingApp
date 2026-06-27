/**
 * RecipeDetail Component
 * Full-page recipe view with hero image, ingredients, instructions
 */

import { IngredientsList } from '../IngredientsList';
import { InstructionsSteps } from '../InstructionsSteps';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';
import type { Recipe } from '@/types/recipe';
import styles from './RecipeDetail.module.css';

// Icons
const BackIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
);

const ShareIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
    </svg>
);

const GlobeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20" />
    </svg>
);

export interface RecipeDetailProps {
    recipe: Recipe | null;
    isLoading?: boolean;
    onBack?: () => void;
}

export function RecipeDetail({ recipe, isLoading = false, onBack }: RecipeDetailProps) {
    const handleShare = async () => {
        if (!recipe) return;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: recipe.name,
                    text: `Check out this recipe: ${recipe.name}`,
                    url: window.location.href,
                });
            } catch {
                // User cancelled or error
            }
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    if (isLoading) {
        return (
            <div className={styles.container}>
                <Skeleton height={400} radius="lg" />
                <div className={styles.content}>
                    <Skeleton height={40} width="70%" />
                    <Skeleton height={24} width="40%" />
                    <div className={styles.grid}>
                        <Skeleton height={300} radius="lg" />
                        <Skeleton height={300} radius="lg" />
                    </div>
                </div>
            </div>
        );
    }

    if (!recipe) {
        return (
            <div className={styles.error}>
                <span className={styles.errorIcon}>😕</span>
                <h2>Recipe not found</h2>
                <p>The recipe you're looking for doesn't exist.</p>
                <Button onClick={onBack}>Go Back</Button>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Hero Image */}
            <div className={styles.hero}>
                <img src={recipe.thumbnail} alt={recipe.name} className={styles.heroImage} width="1200" height="600" loading="lazy" decoding="async" />
                <div className={styles.heroOverlay}>
                    <Button variant="ghost" onClick={onBack} className={styles.backButton}>
                        <BackIcon />
                        <span>Back</span>
                    </Button>
                    <Button variant="ghost" onClick={handleShare} className={styles.shareButton}>
                        <ShareIcon />
                    </Button>
                </div>
            </div>

            {/* Content */}
            <div className={styles.content}>
                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.badges}>
                        <Badge variant="primary">{recipe.category}</Badge>
                        {recipe.area && (
                            <Badge variant="default">
                                <GlobeIcon /> {recipe.area}
                            </Badge>
                        )}
                    </div>
                    <h1 className={styles.title}>{recipe.name}</h1>
                    {recipe.tags.length > 0 && (
                        <div className={styles.tags}>
                            {recipe.tags.map((tag) => (
                                <Badge key={tag} variant="default" size="sm">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>

                {/* Grid: Ingredients + Instructions */}
                <div className={styles.grid}>
                    <IngredientsList
                        ingredients={recipe.ingredients}
                        recipeId={recipe.id}
                        recipeName={recipe.name}
                    />
                    <InstructionsSteps
                        instructions={recipe.instructions}
                        youtubeUrl={recipe.youtubeUrl}
                    />
                </div>

                {/* Source Link */}
                {recipe.sourceUrl && (
                    <a
                        href={recipe.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.source}
                    >
                        View Original Recipe Source →
                    </a>
                )}
            </div>
        </div>
    );
}

export default RecipeDetail;
