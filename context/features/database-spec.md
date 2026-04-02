# Drizzle ORM + Neon PostgreSQL Setup

## Overview

Set up Drizzle ORM with Neon PostgreSQL database.

## Requirements

- Use Neon PostgreSQL (serverless)
- Use Drizzle ORM (v1 RC/beta latest) with `@neondatabase/serverless` driver
- Create initial schema based on data models in project-overview.md (this will evolve)
- Include NextAuth v5 models (Account, Session, VerificationToken)
- Add appropriate indexes and cascade deletes

## References

- Drizzle schema and data models: `@context/project-overview.md`
- Database standards: `@context/coding-standards.md`
- Drizzle ORM docs: https://orm.drizzle.team/docs/overview
- Drizzle + Neon setup: https://orm.drizzle.team/docs/get-started/neon-new
- Drizzle migrations: https://orm.drizzle.team/docs/migrations
- NextAuth Drizzle adapter: https://authjs.dev/getting-started/adapters/drizzle

## Notes

We will have a development branch that we work on that will be in DATABASE_URL and then we will have a production branch. So we ALWAYS create migrations and never push directly unless specified.

IMPORTANT! Never use `db push` or directly update the database structure. All changes go through Drizzle migrations:

- `bun drizzle-kit generate` to create migrations
- `bun drizzle-kit migrate` to run in dev first, then in prod
