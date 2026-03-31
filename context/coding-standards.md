# Coding Standards

## Tooling

| Tool | Purpose | Notes |
|---|---|---|
| **Bun** | Package manager & script runner | Use `bun install`, `bun run dev`, etc. |
| **Biome 2** | Linting & formatting | Replaces ESLint + Prettier; 2-space indent, auto-organized imports |
| **React Compiler** | Auto-memoization | `reactCompiler: true` in `next.config.ts` |

## TypeScript

- Strict mode enabled
- No `any` types — use proper typing or `unknown`
- Define interfaces for all props, API responses, and data models
- Use type inference where obvious, explicit types where helpful

## React

- Functional components only (no class components)
- Use hooks for state and side effects
- Keep components focused — one job per component
- Extract reusable logic into custom hooks

## Next.js

- Server components by default
- Only use `'use client'` when needed (interactivity, hooks, browser APIs)
- Use Server Actions for form submissions and simple mutations
- Use API routes when you need:
  - Webhooks (Stripe, GitHub, etc.)
  - File uploads with progress tracking
  - Long-running operations
  - Specific HTTP status codes or headers
  - Endpoints for future mobile/CLI clients
  - Third-party integrations
- Otherwise, fetch data directly in server components
- Dynamic routes for item/collection pages

## Tailwind CSS v4

**CRITICAL**: We are using Tailwind CSS v4, which uses CSS-based configuration.

- **DO NOT** create `tailwind.config.ts` or `tailwind.config.js` files (those are for v3)
- All theme configuration must be done in CSS using the `@theme` directive in `src/app/globals.css`
- Use CSS custom properties for colors, spacing, etc.
- No JavaScript-based config allowed

Example v4 configuration:

```css
@import "tailwindcss";

@theme {
  --color-primary: oklch(50% 0.2 250);
}
```

## File Organization

```
src/
├── app/                    # Next.js app router
│   ├── (auth)/             # Auth route group (login, register)
│   ├── (dashboard)/        # Main app route group
│   │   ├── items/
│   │   │   └── [type]/     # /items/snippets, /items/prompts, etc.
│   │   ├── collections/
│   │   │   └── [id]/       # /collections/:id
│   │   └── settings/
│   ├── api/                # API routes
│   │   ├── ai/
│   │   ├── stripe/
│   │   └── uploads/
│   ├── layout.tsx
│   └── globals.css         # Tailwind v4 @theme config
├── components/
│   └── [feature]/          # Feature-grouped components
│       └── ComponentName.tsx
├── actions/
│   └── [feature].ts        # Server Actions
├── db/
│   ├── schema.ts           # Drizzle schema
│   ├── index.ts            # DB connection
│   └── seed.ts             # System item types seed
├── types/
│   └── [feature].ts
└── lib/
    └── [utility].ts
```

## Naming

| Kind | Convention | Example |
|---|---|---|
| Components | PascalCase | `ItemCard.tsx` |
| Files | Match component name or kebab-case | `ItemCard.tsx`, `use-search.ts` |
| Functions | camelCase | `getItemsByType()` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_FREE_ITEMS` |
| Types / Interfaces | PascalCase (no prefix) | `Item`, `CollectionWithItems` |

## Styling

- Tailwind CSS for all styling
- Use shadcn/ui components where applicable
- No inline styles
- Dark mode first, light mode as option

## Database

- Use Drizzle ORM for all database operations
- **NEVER** use `db push` or directly update the database structure
- Always create migrations with `bun drizzle-kit generate` for schema changes
- Run `bun drizzle-kit migrate` in dev, then in prod
- Verify migration status before committing

## Data Fetching

- Server components fetch directly with Drizzle
- Client components use Server Actions
- Validate all inputs with Zod

## Error Handling

- Use try/catch in Server Actions
- Return `{ success, data, error }` pattern from actions
- Display user-friendly error messages via toast

## Code Quality

- No commented-out code unless specified
- No unused imports or variables
- Keep functions under 50 lines when possible
