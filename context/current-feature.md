# Current Feature

Seed Data — Populate the database with sample data for development and demos.

## Status

Completed

## Goals

- Create seed script at `src/db/seed.ts` with demo user, system item types, collections, items, tags, and all join table relationships
- Script is idempotent (clears data before seeding)
- Run with `bun run db:seed`

## Notes

- See `context/features/seed-spec.md` for full data spec
- Password: 12345678 hashed with bcryptjs (12 rounds)

## History

<!-- Keep this updated. Earliest to latest -->

- **2026-03-31** — Initial Next.js and Tailwind CSS setup committed and pushed to origin (`chore: initial nextjs and tailwind setup`)
- **2026-04-02** — Dashboard UI Phase 1 completed: ShadCN UI init, Button/Input components, /dashboard route with top bar (search + new item button), sidebar and main placeholders, dark mode by default, Inter + JetBrains Mono fonts
- **2026-04-02** — Dashboard UI Phase 2 completed: Collapsible sidebar with item types (icons, colors, counts, PRO badges), favorite and recent collections, user avatar area, drawer toggle, mobile Sheet drawer
- **2026-04-02** — Dashboard UI Phase 3 completed: Main content area with inline stats, collections grid (with type icons, favorites, item counts), pinned items section, 10 recent items with code previews and tags, mobile-responsive layout, dark mode color/readability tweaks, custom `text-2xs` and `text-xs-plus` theme tokens
- **2026-04-02** — Drizzle ORM + Neon PostgreSQL setup completed: Installed drizzle-orm, @neondatabase/serverless, drizzle-kit. Created schema (10 tables), DB connection, drizzle config. Generated and applied initial migration to Neon dev branch. Added db:generate, db:migrate, db:studio scripts
- **2026-04-02** — Seed data completed: Demo user, 7 system item types, 15 tags, 5 collections, 18 items (snippets, prompts, commands, links), all join table relationships. Fixed ambiguous Drizzle relations for accounts/sessions. Added test script at `scripts/test-seed.ts`
