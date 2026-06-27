import { useState, memo } from 'react';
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
  onSlideClick?: (slide: CarouselSlide) => void;
}

function HeroCarouselComponent({ slides, onSlideClick }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (slides.length === 0) return null;

  const currentSlide = slides[currentIndex]!;

  return (
    <section className={styles.hero}>
      <div className={styles.featured}>
        <div className={styles.imageWrapper}>
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className={styles.image}
            loading="eager"
            decoding="async"
          />
          <div className={styles.overlay} />
          <div className={styles.content}>
            <span className={styles.label}>Featured Recipe</span>
            <h1 className={styles.title}>{currentSlide.title}</h1>
            {currentSlide.subtitle && (
              <p className={styles.subtitle}>{currentSlide.subtitle}</p>
            )}
            <button
              className={styles.cta}
              onClick={() => onSlideClick?.(currentSlide)}
            >
              Cook This
            </button>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <nav className={styles.thumbs} aria-label="Featured recipes">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`${styles.thumb} ${index === currentIndex ? styles.thumbActive : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={slide.title}
            >
              <img
                src={slide.image}
                alt=""
                className={styles.thumbImage}
                loading="lazy"
                decoding="async"
              />
              <span className={styles.thumbLabel}>{slide.title}</span>
            </button>
          ))}
        </nav>
      )}
    </section>
  );
}

export const HeroCarousel = memo(HeroCarouselComponent);

export default HeroCarousel;
