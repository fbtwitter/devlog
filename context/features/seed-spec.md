# Seed Data Specification

## Overview

Create a seed script (`src/db/seed.ts`) to populate the database with sample data for development and demos. Uses Drizzle ORM with Neon PostgreSQL.

## Requirements

### User

- **Email:** demo@devlog.io
- **Name:** Demo User
- **Password:** 12345678 (hash with bcryptjs, 12 rounds)
- **isPro:** false
- **emailVerified:** current date

### System Item Types

| Name    | Icon       | Color   |
| ------- | ---------- | ------- |
| snippet | Code       | #3b82f6 |
| prompt  | Sparkles   | #8b5cf6 |
| command | Terminal   | #f97316 |
| note    | StickyNote | #fde047 |
| file    | File       | #6b7280 |
| image   | Image      | #ec4899 |
| link    | Link       | #10b981 |

Icons are Lucide React component names. All types have `isSystem: true`.

### Collections & Items

#### React Patterns

_Description: Reusable React patterns and hooks_

3 snippets (TypeScript):

- Custom hooks (useDebounce, useLocalStorage, etc.)
- Component patterns (Context providers, compound components)
- Utility functions

#### AI Workflows

_Description: AI prompts and workflow automations_

3 prompts:

- Code review prompts
- Documentation generation
- Refactoring assistance

#### DevOps

_Description: Infrastructure and deployment resources_

- 1 snippet (Docker, CI/CD config)
- 1 command (deployment scripts)
- 2 links (documentation URLs - use real URLs)

#### Terminal Commands

_Description: Useful shell commands for everyday development_

4 commands:

- Git operations
- Docker commands
- Process management
- Package manager utilities

#### Design Resources

_Description: UI/UX resources and references_

4 links (use real URLs):

- CSS/Tailwind references
- Component libraries
- Design systems
- Icon libraries

## References

- Schema: `@src/db/schema.ts`
- DB connection: `@src/db/index.ts`
- Drizzle config: `@drizzle.config.ts`
- Data models: `@context/project-overview.md`

## Notes

- Run with `bun run db:seed`
- Add `"db:seed": "bun src/db/seed.ts"` script to package.json
- Use Drizzle's insert API (not raw SQL)
- Seed should be idempotent — check for existing data or clear before seeding
