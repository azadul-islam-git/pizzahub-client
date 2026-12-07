<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

PizzaHub storefront: single-package Next.js App Router app using npm (`package-lock.json` is the only lockfile). There is no test runner, CI workflow, or backend/data layer.

Node 22+ is required (the `cn` package declares `engines.node >=22`).

## Commands

```bash
npm run dev       # Turbopack dev server; writes to .next/dev
npm run build     # production build (Turbopack)
npm run lint      # ESLint CLI (flat config, ESLint 10)
npx tsc --noEmit  # typecheck; no npm script exists for it
```

There is no test suite. `next build` does not lint, so run lint and `tsc` separately.

## Stack quirks

- **Next.js 16.5** — use the version-matched docs bundled at `node_modules/next/dist/docs/` (`llms.txt` is the index). `params`, `searchParams`, `cookies()`, and `headers()` are async-only. `PageProps`, `LayoutProps`, and `RouteContext` are global generated helpers (used by `src/app/layout.tsx`); run `npx next typegen` if they are missing. Middleware lives in `proxy.ts`, not `middleware.ts`.
- **Tailwind v4 runs through Turbopack**: the `*.css` loader in `next.config.ts` uses `@tailwindcss/turbopack`. There is no `postcss.config.*` or `tailwind.config.*`; do not add one. Theme tokens and dark-mode variables live in `src/app/globals.css`.
- **React Compiler is enabled** (`reactCompiler: true`). Don't add `useMemo`/`useCallback` just for memoization, and expect slower builds.
- **shadcn uses the `base-nova` style over Base UI**, not Radix. Add primitives with `npx shadcn add <component>` (reads `components.json`). Compose with Base UI's `render` prop, not Radix's `asChild`. Base UI's version-matched docs are in `node_modules/@base-ui/react/docs/`.
- **Class merging uses the `cn` package** (compiled `clsx` + `tailwind-merge` replacement), imported as `import { cn } from "cn"`. Do not install/import `clsx` or `tailwind-merge`; `src/lib/utils.ts` only re-exports `cn`.

## Layout

- `src/app/` — App Router routes, root layout, global CSS.
- `src/components/ui/` — shadcn-generated primitives (e.g. `button.tsx`); `src/components/shared/` holds app-level components such as the site logo, kept separate from generated `ui/`.
- `@/*` maps to `src/*`; shadcn aliases are `@/components`, `@/lib`, and `@/hooks` (`src/hooks` does not exist yet).
- Fonts: Fraunces (`--font-display`) and DM Sans (`--font-body`) are loaded in `src/app/layout.tsx`. `globals.css` does not map them to Tailwind font tokens yet (`--font-sans` is self-referential and `--font-mono` references an undefined Geist variable), so fix the `@theme` mapping before relying on `font-*` utilities.
