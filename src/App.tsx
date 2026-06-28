/**
 * Savorly - Recipe Web Application
 * Main App component with home page, recipe detail, and auth
 */

import { useState, useRef, useMemo, lazy, Suspense } from 'react';
import { ThemeProvider, ShoppingProvider, FavoritesProvider, useThemeContext, useShoppingContext } from './shared/context';
import { Navbar, Input, Button, ErrorBoundary, OfflineIndicator } from './components';
import { useKeyboardShortcuts } from './shared/hooks';
import { RecipeCardSkeleton } from './shared/ui/Skeleton';
import type { KeyboardShortcut } from './shared/hooks';
import {
  HeroCarousel,
  CategoryStrip,
  RecipeGrid,
  useCategories,
  useRecipesByCategory,
  useFeaturedRecipes,
} from './features/home';
import { useRecipeDetail } from './features/recipe';
import { AuthProvider, useAuth } from './features/auth';
import { isOnboardingComplete } from './features/onboarding/helpers';
import type { RecipeCardData } from './features/recipe';
import styles from './App.module.css';

// Lazy loaded components for code splitting
const ProfilePage = lazy(() => import('./features/profile/components/ProfilePage/ProfilePage'));
const RecipeDetail = lazy(() => import('./features/recipe/components/RecipeDetail/RecipeDetail'));
const AuthPage = lazy(() => import('./features/auth/components/AuthPage/AuthPage'));
const Onboarding = lazy(() => import('./features/onboarding/components/Onboarding/Onboarding'));
const ShoppingDrawer = lazy(() => import('./features/shopping/components/ShoppingDrawer/ShoppingDrawer'));
const KeyboardShortcutsModal = lazy(() => import('./features/shortcuts/components/KeyboardShortcutsModal/KeyboardShortcutsModal'));

// Loading fallback component with skeleton cards
const LoadingFallback = () => (
  <div className={styles.loadingFallback}>
    <div className={styles.skeletonGrid}>
      {Array.from({ length: 6 }, (_, i) => (
        <RecipeCardSkeleton key={i} />
      ))}
    </div>
  </div>
);

// Hero section skeleton shown during featured recipes loading
const HeroSkeleton = () => (
  <div className={styles.heroSkeleton}>
    <div className={styles.heroSkeletonImage} />
    <div className={styles.heroSkeletonContent}>
      <div className={styles.heroSkeletonLabel} />
      <div className={styles.heroSkeletonTitle} />
      <div className={styles.heroSkeletonSubtitle} />
      <div className={styles.heroSkeletonButton} />
    </div>
  </div>
);

// Icons
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

type ViewType = 'onboarding' | 'auth' | 'home' | 'recipe' | 'profile';

function AppContent() {
  const { isDark, toggleTheme } = useThemeContext();
  const { itemCount } = useShoppingContext();
  const { isAuthenticated, user } = useAuth();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Determine initial view based on onboarding status
  const getInitialView = (): ViewType => {
    if (!isOnboardingComplete()) return 'onboarding';
    return 'auth';
  };

  const [currentView, setCurrentView] = useState<ViewType>(getInitialView);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  // API Hooks
  const { categoryNames, isLoading: categoriesLoading } = useCategories();
  const { slides, isLoading: slidesLoading } = useFeaturedRecipes(5);
  const { recipe, isLoading: recipeLoading } = useRecipeDetail(selectedRecipeId);

  // Derive the effective category: user selection or first available
  const activeCategory = selectedCategory || categoryNames[0] || '';

  const { recipes, isLoading: recipesLoading } = useRecipesByCategory(activeCategory);

  // Filter recipes by search query (memoized)
  const filteredRecipes = useMemo(() => {
    if (!searchQuery) return recipes;
    const query = searchQuery.toLowerCase();
    return recipes.filter(r => r.name.toLowerCase().includes(query));
  }, [recipes, searchQuery]);

  const handleRecipeClick = (recipeData: RecipeCardData) => {
    setSelectedRecipeId(recipeData.id);
    setCurrentView('recipe');
  };

  const handleSlideClick = (slide: { id: string }) => {
    setSelectedRecipeId(slide.id);
    setCurrentView('recipe');
  };

  const handleBack = () => {
    setSelectedRecipeId(null);
    setCurrentView('home');
  };

  const handleAuthSuccess = () => {
    setCurrentView('home');
  };

  const handleOnboardingComplete = () => {
    setCurrentView('auth');
  };

  // Keyboard shortcuts (memoized to prevent event listener re-registration)
  const shortcuts = useMemo<KeyboardShortcut[]>(() => [
    {
      key: '/',
      action: () => searchInputRef.current?.focus(),
      description: 'Focus search',
    },
    {
      key: 'h',
      action: () => {
        setSelectedRecipeId(null);
        setCurrentView('home');
      },
      description: 'Go home',
    },
    {
      key: 'c',
      action: () => setIsCartOpen(true),
      description: 'Open cart',
    },
    {
      key: 't',
      action: toggleTheme,
      description: 'Toggle theme',
    },
    {
      key: 'Escape',
      action: () => {
        setIsCartOpen(false);
        setIsShortcutsOpen(false);
      },
      description: 'Close modal',
    },
    {
      key: '?',
      shift: true,
      action: () => setIsShortcutsOpen(true),
      description: 'Show shortcuts',
    },
  ], [toggleTheme]);

  useKeyboardShortcuts({
    shortcuts,
    enabled: currentView === 'home' || currentView === 'recipe',
  });

  // Show onboarding for first-time users
  if (currentView === 'onboarding') {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <Onboarding onComplete={handleOnboardingComplete} />
      </Suspense>
    );
  }

  // Show auth page
  if (currentView === 'auth' && !isAuthenticated) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <AuthPage
          onSuccess={handleAuthSuccess}
        />
      </Suspense>
    );
  }

  // Show recipe detail view
  if (currentView === 'recipe' && selectedRecipeId) {
    return (
      <div className={styles.app}>
        <Suspense fallback={<LoadingFallback />}>
          <RecipeDetail
            recipe={recipe}
            isLoading={recipeLoading}
            onBack={handleBack}
          />
        </Suspense>

        {/* Shopping Drawer */}
        <Suspense fallback={null}>
          <ShoppingDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </Suspense>

        {/* Floating Cart Button */}
        <button
          className={styles.floatingCart}
          onClick={() => setIsCartOpen(true)}
          aria-label="Open shopping list"
        >
          <CartIcon />
          {itemCount > 0 && (
            <span className={styles.cartBadge}>{itemCount}</span>
          )}
        </button>
      </div>
    );
  }

  // Show profile page
  if (currentView === 'profile') {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <ProfilePage
          onBack={handleBack}
          onRecipeClick={(recipeId) => {
            setSelectedRecipeId(recipeId);
            setCurrentView('recipe');
          }}
        />
      </Suspense>
    );
  }

  // Show home page
  return (
    <div className={styles.app}>
      <Navbar
        logo={
          <a href="/" className={styles.logo}>
            <span className={styles.logoIcon}>🍽️</span>
            <span className={styles.logoText}>Savorly</span>
          </a>
        }
        search={
          <Input
            placeholder="Search recipes..."
            leftIcon={<SearchIcon />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
          />
        }
        actions={
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping list"
              className={styles.cartButton}
            >
              <CartIcon />
              {itemCount > 0 && (
                <span className={styles.navCartBadge}>{itemCount}</span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </Button>
            {isAuthenticated ? (
              <div className={styles.userMenu}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentView('profile')}
                >
                  <UserIcon />
                  <span className={styles.userName}>{user?.email?.split('@')[0]}</span>
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setCurrentView('auth')}
              >
                Sign In
              </Button>
            )}
          </>
        }
      />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Page heading for a11y (visually hidden) */}
          <h1 className={styles.visuallyHidden}>Savorly — Discover Delicious Recipes</h1>

          {/* Hero Carousel */}
          {slidesLoading ? (
            <HeroSkeleton />
          ) : slides.length > 0 && (
            <HeroCarousel
              slides={slides}
              onSlideClick={handleSlideClick}
            />
          )}

          {/* Section Divider */}
          <div className={styles.divider} aria-hidden="true">
            <span className={styles.dividerDiamond}>◆</span>
          </div>

          {/* Category Strip */}
          {categoryNames.length > 0 && (
            <CategoryStrip
              categories={categoryNames}
              activeCategory={activeCategory}
              onCategoryChange={setSelectedCategory}
              isLoading={categoriesLoading || recipesLoading}
            />
          )}

          {/* Section Header */}
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{activeCategory}</h2>
            <p className={styles.sectionSubtitle}>
              {recipesLoading
                ? 'Loading recipes...'
                : `${filteredRecipes.length} recipes found`
              }
            </p>
          </div>

          {/* Recipe Grid */}
          <RecipeGrid
            recipes={filteredRecipes}
            isLoading={recipesLoading}
            onRecipeClick={handleRecipeClick}
            emptyMessage={
              searchQuery
                ? `No recipes found for "${searchQuery}" — try a different search term`
                : 'No recipes in this category yet — explore another category or search by ingredient'
            }
          />
        </div>
      </main>

      {/* Shopping Drawer */}
      <Suspense fallback={null}>
        <ShoppingDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </Suspense>

      {/* Keyboard Shortcuts Modal */}
      <Suspense fallback={null}>
        <KeyboardShortcutsModal
          isOpen={isShortcutsOpen}
          onClose={() => setIsShortcutsOpen(false)}
        />
      </Suspense>

      {/* Offline Indicator */}
      <OfflineIndicator />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider>
          <ShoppingProvider>
            <FavoritesProvider>
              <AppContent />
            </FavoritesProvider>
          </ShoppingProvider>
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
