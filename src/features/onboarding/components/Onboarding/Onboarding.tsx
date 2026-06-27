/**
 * Onboarding Component
 * First-time user tutorial with animated slides
 */

import { useState, useEffect } from 'react';
import { Button } from '../../../../components/ui/Button';
import styles from './Onboarding.module.css';

// Icons
const ChefIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v2" />
        <path d="M19 9a7 7 0 1 0-14 0c0 1.44.44 2.78 1.19 3.89.73 1.09 1.29 2.33 1.42 3.65a1.98 1.98 0 0 0 1.97 1.76h6.84a1.98 1.98 0 0 0 1.97-1.76c.13-1.32.69-2.56 1.42-3.65A6.97 6.97 0 0 0 19 9Z" />
    </svg>
);

const SearchIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
    </svg>
);

const HeartIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

const CartIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
);

interface OnboardingSlide {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: string;
}

const SLIDES: OnboardingSlide[] = [
    {
        icon: <ChefIcon />,
        title: "Welcome to Savorly",
        description: "Discover thousands of delicious recipes from around the world. Your culinary journey starts here!",
        color: "var(--color-primary)",
    },
    {
        icon: <SearchIcon />,
        title: "Find Your Favorites",
        description: "Browse by category, search by ingredients, or explore trending recipes. Finding dinner inspiration has never been easier.",
        color: "#3b82f6",
    },
    {
        icon: <HeartIcon />,
        title: "Save & Organize",
        description: "Heart your favorite recipes to save them for later. Build your personal cookbook with recipes you love.",
        color: "#ef4444",
    },
    {
        icon: <CartIcon />,
        title: "Smart Shopping List",
        description: "Add ingredients directly to your shopping list. Check items off as you shop — cooking made simple!",
        color: "#8b5cf6",
    },
];

const ONBOARDING_KEY = 'savorly_onboarding_complete';

export interface OnboardingProps {
    onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    const isLastSlide = currentSlide === SLIDES.length - 1;

    const handleNext = () => {
        if (isLastSlide) {
            handleComplete();
        } else {
            setCurrentSlide(prev => prev + 1);
        }
    };

    const handleSkip = () => {
        handleComplete();
    };

    const handleComplete = () => {
        setIsExiting(true);
        localStorage.setItem(ONBOARDING_KEY, 'true');
        setTimeout(() => {
            onComplete();
        }, 300);
    };

    const handleDotClick = (index: number) => {
        setCurrentSlide(index);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === 'Enter') {
                handleNext();
            } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
                setCurrentSlide(prev => prev - 1);
            } else if (e.key === 'Escape') {
                handleSkip();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlide, isLastSlide]);

    const slide = SLIDES[currentSlide]!;

    return (
        <div className={`${styles.container} ${isExiting ? styles.exiting : ''}`}>
            <div className={styles.content}>
                {/* Skip button */}
                {!isLastSlide && (
                    <button className={styles.skipButton} onClick={handleSkip}>
                        Skip
                    </button>
                )}

                {/* Slide content */}
                <div className={styles.slideWrapper} key={currentSlide}>
                    <div
                        className={styles.iconWrapper}
                        style={{ background: `${slide.color}15`, color: slide.color }}
                    >
                        {slide.icon}
                    </div>

                    <h1 className={styles.title}>{slide.title}</h1>
                    <p className={styles.description}>{slide.description}</p>
                </div>

                {/* Dots */}
                <div className={styles.dots}>
                    {SLIDES.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
                            onClick={() => handleDotClick(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Button */}
                <Button
                    variant="primary"
                    size="lg"
                    onClick={handleNext}
                    className={styles.nextButton}
                    fullWidth
                >
                    {isLastSlide ? "Get Started" : "Next"}
                </Button>

                {/* Keyboard hint */}
                <p className={styles.hint}>
                    Press <kbd>→</kbd> or <kbd>Enter</kbd> to continue
                </p>
            </div>
        </div>
    );
}

// Helper to check if onboarding is complete
export function isOnboardingComplete(): boolean {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem(ONBOARDING_KEY) === 'true';
}

// Helper to reset onboarding (for testing)
export function resetOnboarding(): void {
    localStorage.removeItem(ONBOARDING_KEY);
}

export default Onboarding;
