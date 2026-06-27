/**
 * HeroCarousel Component
 * Auto-rotating featured recipes carousel
 * Memoized to prevent unnecessary re-renders
 */

import { useState, useEffect, useCallback, memo } from 'react';
import styles from './HeroCarousel.module.css';

export interface CarouselSlide {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  onClick?: () => void;
}

export interface HeroCarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number;
  onSlideClick?: (slide: CarouselSlide) => void;
}

function HeroCarouselComponent({
  slides,
  autoPlayInterval = 5000,
  onSlideClick,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Auto-play
  useEffect(() => {
    if (autoPlayInterval <= 0 || slides.length <= 1) return;

    const interval = setInterval(goToNext, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlayInterval, goToNext, slides.length]);

  if (slides.length === 0) return null;

  const currentSlide = slides[currentIndex]!;

  return (
    <div className={styles.carousel}>
      <div
        className={styles.slide}
        onClick={() => onSlideClick?.(currentSlide)}
        role="button"
        tabIndex={0}
      >
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className={styles.image}
          loading="eager"
          decoding="async"
        />
        <div className={styles.overlay}>
          <div className={styles.content}>
            {currentSlide.subtitle && (
              <span className={styles.subtitle}>{currentSlide.subtitle}</span>
            )}
            <h2 className={styles.title}>{currentSlide.title}</h2>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            className={`${styles.arrow} ${styles.prev}`}
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            className={`${styles.arrow} ${styles.next}`}
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}

      {/* Dots */}
      {slides.length > 1 && (
        <div className={styles.dots}>
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Memoized export to prevent re-renders when parent updates
export const HeroCarousel = memo(HeroCarouselComponent);

export default HeroCarousel;

