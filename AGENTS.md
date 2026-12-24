# AGENTS.md

Guidance for coding agents working in this repository.

## Commands

- `npm run dev` — start the Vite development server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — ESLint with zero warnings allowed
- `npm run lint:fix` — apply ESLint autofixes
- `npm run typecheck` — TypeScript project build with `--noEmit`
- `npm run knip` — fail on unused files, exports, and dependencies
- `npm run format` — format `src/**/*.{ts,tsx,css,md}` with Prettier
- `npm run format:check` — check Prettier formatting for those files

There is no automated test suite.

## Stack

- React 18, TypeScript, Vite
- Tailwind CSS 3
- Supabase (Postgres, Auth, Edge Functions)
- Zustand and React Router
- Node.js `^20.19.0 || >=22.12.0` (see `.nvmrc` and `package.json` `engines`)

## Layout

- `src/pages/` — route components, including `src/pages/modules/`
- `src/components/` — feature UI
- `src/lib/` — Supabase, GitHub, OpenAI proxy, analytics helpers
- `src/stores/` — `authStore`, `projectStore`, `themeStore`
- `supabase/migrations/` — SQL migrations
- `supabase/functions/` — Deno Edge Functions

Unauthenticated users see `Landing.tsx`. Authenticated routes render through `AppLayout.tsx`.

## Environment

Copy `.env.example` to `.env`. Required for local runtime:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Optional:

- `VITE_GITHUB_CLIENT_ID`
- `VITE_GA_MEASUREMENT_ID`

Edge Functions also need secrets such as `GITHUB_CLIENT_SECRET` in the Supabase project. Deploy function changes with the Supabase CLI (`npx supabase functions deploy <name>`).

## Quality checks

CI runs typecheck, lint, knip, format check, and production build on Node 20.19.x and 22.x. Keep those commands passing. Do not commit `.env`.
