/**
 * HomeChef - Recipe Web Application
 * Main App component with providers
 */

import { ThemeProvider, ShoppingProvider } from './context';
import { useThemeContext } from './context/ThemeContext';

// Temporary home content - will be replaced with actual components
function HomeContent() {
  const { theme, toggleTheme, isDark } = useThemeContext();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      padding: '2rem',
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
        🍽️ Savorly
      </h1>
      <p style={{ color: 'var(--color-text-secondary)' }}>
        Discover delicious recipes from around the world
      </p>
      <button
        onClick={toggleTheme}
        style={{
          padding: '0.75rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--color-primary)',
          color: 'white',
          fontWeight: 600,
          cursor: 'pointer',
          border: 'none',
          transition: 'all var(--transition-fast)',
        }}
      >
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
      <p style={{
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-muted)',
        marginTop: '2rem',
      }}>
        Current theme: <strong>{theme}</strong>
      </p>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ShoppingProvider>
        <HomeContent />
      </ShoppingProvider>
    </ThemeProvider>
  );
}

export default App;
