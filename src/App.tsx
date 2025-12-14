/**
 * Savorly - Recipe Web Application
 * Main App component with home page and recipe detail
 */

import { useState } from 'react';
import { ThemeProvider, ShoppingProvider, useThemeContext, useShoppingContext } from './context';
import { Navbar, Input, Button, Drawer } from './components';
import {
  HeroCarousel,
  CategoryStrip,
  RecipeGrid,
  useCategories,
  useRecipesByCategory,
  useFeaturedRecipes,
} from './features/home';
import { RecipeDetail, useRecipeDetail } from './features/recipe';
import type { RecipeCardData } from './features/recipe';
import styles from './App.module.css';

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

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

function ShoppingDrawerContent() {
  const { items, removeItem, toggleItem, clearAll, clearChecked, uncheckedCount } = useShoppingContext();

  if (items.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <span className={styles.emptyIcon}>🛒</span>
        <p>Your shopping list is empty</p>
        <p className={styles.emptyHint}>Click + on ingredients to add them</p>
      </div>
    );
  }

  return (
    <div className={styles.cartContent}>
      <div className={styles.cartItems}>
        {items.map((item) => (
          <div
            key={item.id}
            className={`${styles.cartItem} ${item.checked ? styles.checked : ''}`}
            onClick={() => toggleItem(item.id)}
          >
            <div className={styles.cartItemCheck}>
              {item.checked && '✓'}
            </div>
            <div className={styles.cartItemInfo}>
              <span className={styles.cartItemName}>{item.name}</span>
              {item.measure && (
                <span className={styles.cartItemMeasure}>{item.measure}</span>
              )}
            </div>
            <button
              className={styles.cartItemRemove}
              onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
              aria-label="Remove item"
            >
              <TrashIcon />
            </button>
          </div>
        ))}
      </div>
      <div className={styles.cartActions}>
        <Button variant="outline" size="sm" onClick={clearChecked} disabled={uncheckedCount === items.length}>
          Clear Checked
        </Button>
        <Button variant="danger" size="sm" onClick={clearAll}>
          Clear All
        </Button>
      </div>
    </div>
  );
}

function HomePage() {
  const { isDark, toggleTheme } = useThemeContext();
  const { itemCount } = useShoppingContext();
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // API Hooks
  const { categoryNames, isLoading: categoriesLoading } = useCategories();
  const { slides, isLoading: slidesLoading } = useFeaturedRecipes(5);
  const { recipe, isLoading: recipeLoading } = useRecipeDetail(selectedRecipeId);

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

  const handleRecipeClick = (recipeData: RecipeCardData) => {
    setSelectedRecipeId(recipeData.id);
  };

  const handleSlideClick = (slide: { id: string }) => {
    setSelectedRecipeId(slide.id);
  };

  const handleBack = () => {
    setSelectedRecipeId(null);
  };

  // Show recipe detail view
  if (selectedRecipeId) {
    return (
      <div className={styles.app}>
        <RecipeDetail
          recipe={recipe}
          isLoading={recipeLoading}
          onBack={handleBack}
        />

        {/* Shopping Drawer */}
        <Drawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          title="Shopping List"
          position="right"
        >
          <ShoppingDrawerContent />
        </Drawer>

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
          </>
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

      {/* Shopping Drawer */}
      <Drawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        title="Shopping List"
        position="right"
      >
        <ShoppingDrawerContent />
      </Drawer>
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
