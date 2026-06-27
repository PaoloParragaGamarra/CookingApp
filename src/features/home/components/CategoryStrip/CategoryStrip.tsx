/**
 * CategoryStrip Component
 * Horizontal scrollable category filter
 */

import { memo, useRef } from 'react';
import styles from './CategoryStrip.module.css';

export interface CategoryStripProps {
    categories: string[];
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    isLoading?: boolean;
}

export const CategoryStrip = memo(function CategoryStrip({
    categories,
    activeCategory,
    onCategoryChange,
    isLoading = false,
}: CategoryStripProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
        scrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' });
    };

    const scrollRight = () => {
        scrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' });
    };

    return (
        <div className={styles.wrapper}>
            <button
                className={`${styles.scrollBtn} ${styles.scrollLeft}`}
                onClick={scrollLeft}
                aria-label="Scroll left"
            >
                ‹
            </button>

            <div className={styles.strip} ref={scrollRef}>
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`${styles.category} ${activeCategory === category ? styles.active : ''
                            } ${isLoading ? styles.loading : ''}`}
                        onClick={() => onCategoryChange(category)}
                        disabled={isLoading}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <button
                className={`${styles.scrollBtn} ${styles.scrollRight}`}
                onClick={scrollRight}
                aria-label="Scroll right"
            >
                ›
            </button>
        </div>
    );
});

export default CategoryStrip;
