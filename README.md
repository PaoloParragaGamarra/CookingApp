# Savorly — Recipe Discovery SPA

Discover, save, and cook recipes from around the world. Browse thousands of meals from TheMealDB, search by category/ingredient/area, bookmark favorites, build a shopping list, and explore every step — all with a dark-mode-friendly, keyboard-navigable interface.

## Features

- Search & filter meals by category, ingredient, or area of origin
- Recipe detail view with ingredients, measures, instructions, and embedded YouTube tutorial
- Persistent favorites sync with Supabase (authenticated) or localStorage (guest)
- Shopping list drawer with per-item check-off
- Interactive onboarding flow for first-time visitors
- Keyboard shortcuts (`?` to open modal)
- Dark mode with system-preference detection
- Responsive design (mobile-first)

## Stack

- **React 19** + **Vite 7** (build, HMR, code-splitting)
- **TypeScript** strict mode (`strict: true`, `noUncheckedIndexedAccess`)
- **Supabase** (authentication only)
- **TheMealDB API** (recipe data)
- **CSS Modules** + custom properties for theming
- **Vitest** + **Testing Library** (unit/integration)
- **Playwright** (e2e)

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production bundle |
| `npm run test` | Run unit/integration tests (Vitest) |
| `npm run test:e2e` | Run end-to-end tests (Playwright) |
| `npm run lint` | Lint all source files (ESLint) |
| `npm run format` | Check formatting (Prettier) |
| `npm run preview` | Preview production build locally |

## Project structure

```
src/
├── config/           # App constants and configuration
├── features/         # Feature modules (auth, home, recipe, shopping, …)
├── services/         # External API integrations (TheMealDB, Supabase)
├── shared/
│   ├── components/   # Shared components
│   ├── context/      # React context providers
│   ├── hooks/        # Shared hooks (useApi, useTheme, useLocalStorage)
│   ├── styles/       # CSS custom properties and theming
│   ├── ui/           # UI primitives (Button, Input, Skeleton, …)
│   └── utils/        # Utility functions
├── test/             # Test setup and helpers
└── types/            # Shared TypeScript type definitions
```

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_MEALDB_API_KEY` | No (defaults to `"1"`) | TheMealDB API key |
| `VITE_SUPABASE_URL` | Yes | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key |

## APIs

- **[TheMealDB](https://www.themealdb.com/api.php)** — meal/recipe data (free tier with test key `"1"`)
- **[Supabase](https://supabase.com)** — authentication only (sign-up, sign-in, session management)
