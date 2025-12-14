/**
 * Savorly - Recipe Web Application
 * Main App component with full home page
 */

import { useState } from 'react';
import { ThemeProvider, ShoppingProvider, useThemeContext } from './context';
import { Navbar, Input, Button } from './components';
import {
  HeroCarousel,
  CategoryStrip,
  RecipeGrid,
  useCategories,
  useRecipesByCategory,
  useFeaturedRecipes,
} from './features/home';
import type { RecipeCardData } from './features/recipe';
import styles from './App.module.css';

// Search Icon SVG
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

// Sun/Moon Icons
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

function HomePage() {
  const { isDark, toggleTheme } = useThemeContext();
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // API Hooks
  const { categoryNames, isLoading: categoriesLoading } = useCategories();
  const { slides, isLoading: slidesLoading } = useFeaturedRecipes(5);

  // Set default category once loaded
  if (!activeCategory && categoryNames.length > 0) {
    setActiveCategory(categoryNames[0]);
  }

  const { recipes, isLoading: recipesLoading } = useRecipesByCategory(activeCategory);

  // Filter recipes by search query
  const filteredRecipes = searchQuery
    ? recipes.filter(r =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : recipes;

  const handleRecipeClick = (recipe: RecipeCardData) => {
    console.log('Recipe clicked:', recipe);
    // TODO: Navigate to recipe detail
  };

  const handleSlideClick = (slide: { id: string }) => {
    console.log('Slide clicked:', slide.id);
    // TODO: Navigate to recipe detail
  };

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
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </Button>
        }
      />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Hero Carousel */}
          {!slidesLoading && slides.length > 0 && (
            <HeroCarousel
              slides={slides}
              onSlideClick={handleSlideClick}
            />
          )}

          {/* Category Strip */}
          {categoryNames.length > 0 && (
            <CategoryStrip
              categories={categoryNames}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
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
                ? `No recipes found for "${searchQuery}"`
                : 'No recipes available in this category'
            }
          />
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ShoppingProvider>
        <HomePage />
      </ShoppingProvider>
    </ThemeProvider>
  );
}

export default App;
