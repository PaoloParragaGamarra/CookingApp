# Savorly (CookingApp)

A recipe discovery SPA that lets users browse, search, and view recipes from around the world via TheMealDB API, with Supabase authentication, favorites, shopping lists, and dark mode.

## Stack

- Language: Strict TypeScript (ES2022, `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`)
- Framework / runtime: React 19 + Vite 7
- Database: None — Supabase for auth only; TheMealDB API for recipe data
- Testing: Vitest + Testing Library + MSW (unit/integration), Playwright (e2e)

## Commands

- `npm run dev` — starts the Vite dev server
- `npm run build` — type-checks with `tsc -b` and bundles with `vite build`
- `npm run test` — runs Vitest unit/integration tests
- `npm run test:e2e` — runs Playwright end-to-end tests
- `npm run lint` — lints all `*.ts,tsx` files with ESLint 9 flat config
- `npm run format` — checks formatting with Prettier
- `npm run analyze` — builds with bundle visualization (rollup-plugin-visualizer)
- `npm run preview` — previews the production build locally

## Project Structure

- `src/` — application source code
- `src/shared/` — shared modules: `components/`, `context/`, `hooks/`, `layout/`, `styles/`, `ui/`, `utils/`
- `src/features/` — feature modules (`auth/`, `home/`, `onboarding/`, `profile/`, `recipe/`, `shopping/`, `shortcuts/`)
- `src/services/` — external API integrations (`api/` for TheMealDB, `supabase/` for Supabase)
- `src/types/` — shared TypeScript type definitions
- `src/config/` — app constants and configuration
- `src/test/` — test utilities, setup, and helpers

## Conventions

- PascalCase for components and files (`RecipeCard.tsx`), camelCase for hooks/utilities (`useTheme.ts`).
- Colocated CSS Modules: `ComponentName/ComponentName.module.css` next to `ComponentName.tsx`.
- Feature-based module structure under `src/features/`, each with its own `components/`, `hooks/`, etc.
- Barrel `index.ts` re-exports in every module directory.
- `React.lazy()` + `Suspense` for code-split pages (auth, profile, recipe detail, onboarding, shopping drawer, shortcuts).
- `React.memo` on Card components; `forwardRef` on UI primitives (`Button`, `Input`).
- Custom `useApi` hook for generic loading/error state; `ErrorBoundary` class component at the app root.
- CSS custom properties in `src/shared/styles/` for theming; dark mode via `[data-theme="dark"]`.
- Environment variables follow the `VITE_*` convention; `.gitignore` ignores `.env*` patterns.

## Don'ts

- Do not install new dependencies without asking first.
- Do not touch `docs/` files — they are reference notes, not source of truth.
- Never commit real `.env*` secrets — the `.gitignore` already excludes them.
- Do not use `any` in TypeScript without explicit justification — maintain strict mode.

## Workflow

- Before tackling a non-trivial task, propose a plan and wait for my OK.
- One task at a time; once finished, let me know what changed so I can review it.
- If you are not at least 80% sure, ask. Do not guess.

## Documentation

- `eslint.config.js` — ESLint 9 flat config with typescript-eslint, react-hooks, react-refresh, jsx-a11y, unused-imports, prettier integration.
- `tsconfig.app.json` — TypeScript config for `src/` (strict, ES2022, ESNext modules, path aliases `@/*` and `@features/*`).
- `vite.config.ts` — Vite 7 configuration with React plugin, path aliases, CSP headers, manual vendor chunk, and conditional bundle analyzer.
- `src/config/constants.ts` — app-wide constants (names, keys, breakpoints, animations).
- `docs/` — supplementary design notes and best-practice references.
