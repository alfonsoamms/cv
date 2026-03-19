# CLAUDE.md — AI Assistant Guide for the CV Project

This file provides context for AI assistants (Claude, Copilot, etc.) working in this repository.

## Project Overview

A minimalist, print-friendly CV/resume web application built with **Next.js 14 + TypeScript**. The app renders a single-page CV with a keyboard command palette, GraphQL API, and Docker deployment support.

**Primary use case:** Customize `src/data/resume-data.tsx` with your own content and deploy.

---

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Inter font, Analytics, metadata)
│   ├── page.tsx            # Main CV page — renders all sections
│   ├── globals.css         # Global styles + CSS variables for theming
│   └── graphql/
│       └── route.ts        # Apollo GraphQL API endpoint at /api/graphql
├── apollo/
│   ├── type-defs.ts        # GraphQL schema (TypeGraphQL decorators)
│   └── resolvers.ts        # Resolver that returns RESUME_DATA
├── components/
│   ├── command-menu.tsx    # Cmd/Ctrl+J command palette (client component)
│   ├── print-drawer.tsx    # Print dialog
│   ├── project-card.tsx    # Project display card
│   ├── icons/              # Custom SVG icons (GitHub, LinkedIn, X)
│   └── ui/                 # shadcn/ui primitives (avatar, badge, button, etc.)
├── data/
│   └── resume-data.tsx     # *** SINGLE SOURCE OF TRUTH for all CV content ***
├── images/
│   └── logos/              # 18 company/project logos (SVG/PNG)
└── lib/
    └── utils.ts            # cn() utility (clsx + tailwind-merge)
```

---

## Key Files to Know

| File | Role |
|------|------|
| `src/data/resume-data.tsx` | All CV content lives here. Edit this to change names, experience, education, projects, contact links. |
| `src/app/page.tsx` | Renders the full CV layout from `RESUME_DATA`. |
| `src/app/globals.css` | CSS custom properties for light/dark theming. |
| `src/lib/utils.ts` | `cn()` helper — always use this to merge Tailwind classes. |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (strict mode) |
| Styling | TailwindCSS 3 + CSS variables |
| Components | shadcn/ui (Radix UI primitives) |
| Icons | Lucide React + custom SVG icons |
| API | Apollo Server 4 + TypeGraphQL |
| Analytics | Vercel Analytics |
| Package manager | Yarn |

---

## Development Commands

```bash
yarn dev      # Development server at localhost:3000
yarn build    # Production build
yarn start    # Run production build
yarn lint     # ESLint check

# Docker
docker compose build
docker compose up -d
docker compose down
```

---

## Code Conventions

### Component patterns
- **Server Components** by default for pages and layouts.
- **Client Components** must be explicitly marked `"use client"` — only `command-menu.tsx` and `print-drawer.tsx` are client components.
- All components are functional with TypeScript interfaces for props.

### Naming
- Files: `kebab-case.tsx`
- Components: `PascalCase`
- Constants: `UPPER_SNAKE_CASE` (e.g., `RESUME_DATA`)
- Types/interfaces: `PascalCase`

### Imports
- Use the `@/*` path alias for all imports from `src/` (e.g., `@/components/ui/button`).
- Never use relative paths like `../../components`.

### Styling
- Use `cn()` from `@/lib/utils` to merge Tailwind classes — never concatenate class strings manually.
- All color tokens are CSS variables defined in `globals.css`; use `bg-background`, `text-foreground`, etc.
- Dark mode is class-based (`.dark`), controlled by Tailwind's `darkMode: "class"` strategy.
- Print styles use the `print:` Tailwind prefix. The `.print-force-new-page` class inserts page breaks.

### GraphQL
- Schema is defined with TypeGraphQL decorators in `src/apollo/type-defs.ts`.
- The API is read-only — no mutations.
- All queries return data from `RESUME_DATA`.

---

## How to Update the CV

The only file that needs editing for content changes is **`src/data/resume-data.tsx`**. It exports a single `RESUME_DATA` constant with:

- `name`, `initials`, `location`, `locationLink`
- `about`, `summary`
- `avatarUrl`
- `contact` — email, phone, social links (with icons)
- `education[]` — school, degree, start/end dates
- `work[]` — company (with logo/link), title, dates, description, badges
- `skills[]` — string array
- `projects[]` — title, description, tags, links, logo

After editing, run `yarn dev` and verify the layout at `localhost:3000`.

---

## Deployment

**Vercel (recommended):** Push to GitHub and import the repo in Vercel. No environment variables needed.

**Docker:**
```bash
docker compose build
docker compose up -d   # Runs on port 3000
```

---

## TypeScript Notes

- `tsconfig.json` has `strict: true` — all code must be fully typed.
- Decorators are enabled (`experimentalDecorators: true`) for TypeGraphQL.
- `isolatedModules: true` is required by Next.js; avoid `const enum`.
- Path alias: `@/*` → `./src/*`.

---

## What to Avoid

- Do not add client-side state/hooks to components unless absolutely necessary — keep the footprint minimal.
- Do not introduce new dependencies without a clear reason; the project intentionally has a small dependency tree.
- Do not modify `src/components/ui/` files directly — these are generated by shadcn/ui. If you need to extend a component, wrap it instead.
- Do not commit built artifacts (`.next/`) or node_modules.
