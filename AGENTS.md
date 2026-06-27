# CookingApp (Savorly)

A recipe discovery SPA that lets users browse, search, and view recipes from around the world via TheMealDB API, with Supaba se authentication, favorites, shopping lists, and dark mode.

## Stack

- Language: Strict TypeScript (ES2022, `strict: true`, `noUnusedLocals`, `noUnusedParameters`)
- Framework / runtime: React 19 + Vite 7
- Database: None — Supabase for auth only; TheMealDB API for recipe data
- Testing: Not configured

## Commands

- `npm run dev` — starts the Vite dev server
- `npm run build` — type-checks with `tsc -b` and bundles with `vite build`
- `npm run lint` — lints all `*.ts,tsx` files with ESLint 9 flat config
- `npm run preview` — previews the production build locally

## Project Structure

- `src/` — application source code
- `src/components/` — shared/reusable UI components (`common/`, `layout/`, `ui/`)
- `src/features/` — feature modules (`auth/`, `home/`, `recipe/`, `shopping/`, `profile/`, `onboarding/`, `shortcuts/`)
- `src/hooks/` — custom React hooks
- `src/context/` — React Context providers (`Theme`, `Favorites`, `Shopping`, `Auth`)
- `src/services/` — external API integrations (`api/` for TheMealDB, `supabase/`)
- `src/types/` — shared TypeScript type definitions
- `src/config/` — app constants and configuration
- `docs/` — development notes and reference documentation

## Conventions

- PascalCase for components and files (`RecipeCard.tsx`), camelCase for hooks/utilities (`useTheme.ts`).
- Colocated CSS Modules: `ComponentName/ComponentName.module.css` next to `ComponentName.tsx`.
- Feature-based module structure under `src/features/`, each with its own `components/`, `hooks/`, `context/`.
- Barrel `index.ts` re-exports in every module directory.
- `React.lazy()` + `Suspense` for code-split pages (profile, recipe detail).
- `React.memo` on Card components; `forwardRef` on UI primitives (`Button`, `Input`).
- Custom `useApi` hook for generic loading/error state; `ErrorBoundary` class component at the app root.
- CSS custom properties in `src/styles/variables.css` for theming; dark mode via `[data-theme="dark"]`.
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

- `eslint.config.js` — ESLint 9 flat config with typescript-eslint, react-hooks, react-refresh
- `tsconfig.app.json` — TypeScript config for `src/` (strict, ES2022, ESNext modules)
- `vite.config.ts` — Vite 7 configuration with React plugin
- `src/config/constants.ts` — app-wide constants (names, keys, breakpoints)
- `docs/` — supplementary design notes and best-practice references
