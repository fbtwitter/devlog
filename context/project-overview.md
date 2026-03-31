# Devlog — Project Overview

> **One hub for everything a developer needs.**
> Snippets, prompts, commands, notes, links, files — searchable, organized, AI-enhanced.

---

## Table of Contents

- [Problem](#problem)
- [Target Users](#target-users)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Data Model](#data-model)
- [Drizzle Schema](#drizzle-schema)
- [Features](#features)
- [UI/UX](#uiux)
- [Monetization](#monetization)
- [Useful Links](#useful-links)

---

## Problem

Developers keep their essentials scattered across too many tools:

| What | Where it ends up |
|---|---|
| Code snippets | VS Code, Notion, Gists |
| AI prompts | Chat histories |
| Context files | Buried in project folders |
| Useful links | Browser bookmarks |
| Documentation | Random folders |
| Terminal commands | `.bash_history`, `.txt` files |
| Boilerplates | GitHub Gists, Notion |

This causes **context switching**, **lost knowledge**, and **inconsistent workflows**. Devlog solves this by providing a single, fast, searchable, AI-enhanced hub for all developer knowledge and resources.

---

## Target Users

| Persona | Needs |
|---|---|
| **Everyday Developer** | Fast access to snippets, prompts, commands, links |
| **AI-first Developer** | Save prompts, context files, system messages, workflows |
| **Content Creator / Educator** | Store code blocks, explanations, course notes |
| **Full-stack Builder** | Collect patterns, boilerplates, API examples |

---

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| **Framework** | Next.js 16 / React 19 | SSR pages, API routes, single codebase |
| **Language** | TypeScript | End-to-end type safety |
| **Database** | Neon (PostgreSQL) | Serverless Postgres in the cloud |
| **ORM** | Drizzle ORM (v1 RC/beta latest) | Type-safe queries, migration-based schema management |
| **Auth** | NextAuth v5 | Email/password + GitHub OAuth |
| **File Storage** | Cloudflare R2 | S3-compatible object storage for uploads |
| **AI** | OpenAI `gpt-5-nano` | Auto-tagging, summaries, code explanation, prompt optimization |
| **Styling** | Tailwind CSS v4 + shadcn/ui | Utility-first CSS with accessible component primitives |
| **Cache** | Redis (TBD) | Optional caching layer |

### Key Links

| Resource | URL |
|---|---|
| Next.js Docs | <https://nextjs.org/docs> |
| Drizzle ORM Docs | <https://orm.drizzle.team/docs/overview> |
| Drizzle + Neon Guide | <https://orm.drizzle.team/docs/get-started/neon-new> |
| NextAuth v5 Docs | <https://authjs.dev/getting-started> |
| shadcn/ui | <https://ui.shadcn.com> |
| Tailwind CSS v4 | <https://tailwindcss.com/docs> |
| Cloudflare R2 Docs | <https://developers.cloudflare.com/r2> |
| OpenAI API Docs | <https://platform.openai.com/docs> |
| Neon Docs | <https://neon.tech/docs> |

> **⚠️ IMPORTANT:** Never use `db push` or directly update the database structure. All changes go through Drizzle migrations, run in dev first, then in prod.

---

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                      │
│  Next.js 16 (React 19) — SSR Pages + Client Components      │
│  Tailwind CSS v4 + shadcn/ui                                 │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│                    NEXT.JS API ROUTES                         │
│  /api/items     — CRUD for items                             │
│  /api/collections — CRUD for collections                     │
│  /api/search    — Full-text & filtered search                │
│  /api/tags      — Tag management                             │
│  /api/ai/*      — AI features (Pro only)                     │
│  /api/uploads   — File upload handler                        │
│  /api/auth/*    — NextAuth v5 endpoints                      │
│  /api/stripe/*  — Billing & subscription webhooks            │
└──────┬──────────────┬──────────────┬─────────────────────────┘
       │              │              │
       ▼              ▼              ▼
┌────────────┐ ┌────────────┐ ┌────────────┐
│   Neon     │ │ Cloudflare │ │  OpenAI    │
│ PostgreSQL │ │     R2     │ │ gpt-5-nano │
│  (Drizzle) │ │  (Files)   │ │   (AI)     │
└────────────┘ └────────────┘ └────────────┘
```

### URL Structure

```
/                         → Dashboard (collections + recent items)
/items/snippets           → All snippets
/items/prompts            → All prompts
/items/commands           → All commands
/items/notes              → All notes
/items/links              → All links
/items/files              → All files (Pro)
/items/images             → All images (Pro)
/collections              → All collections
/collections/:id          → Single collection with its items
/settings                 → User settings, billing, export
```

---

## Data Model

### Entity Relationship Diagram

```
┌──────────┐       ┌───────────┐       ┌──────────────┐
│   User   │──1:N──│   Item    │──N:1──│   ItemType   │
│          │       │           │       │              │
│ id       │       │ id        │       │ id           │
│ name     │       │ title     │       │ name         │
│ email    │       │ content   │       │ icon         │
│ isPro    │       │ fileUrl   │       │ color        │
│ stripeId │       │ url       │       │ isSystem     │
│ ...      │       │ language  │       │ userId (FK)  │
└──────────┘       │ isFavorite│       └──────────────┘
     │             │ isPinned  │
     │             │ ...       │
     │             └─────┬─────┘
     │                   │
     │              N:M (join)
     │                   │
     │             ┌─────┴─────┐       ┌──────────┐
     │             │  ItemColl │       │   Tag    │
     │             │ (join)    │       │          │
     │             │ itemId    │       │ id       │
     │             │ collId    │       │ name     │
     │             │ addedAt   │       └────┬─────┘
     │             └─────┬─────┘            │
     │                   │              N:M (join)
     │             ┌─────┴──────┐      ┌────┴─────┐
     └──1:N───────│ Collection │      │ ItemTag  │
                   │            │      │ (join)   │
                   │ id         │      │ itemId   │
                   │ name       │      │ tagId    │
                   │ description│      └──────────┘
                   │ isFavorite │
                   │ defaultType│
                   └────────────┘
```

---

## Drizzle Schema

Below is the full Drizzle schema. This extends the NextAuth v5 schema with application-specific tables.

```typescript
// src/db/schema.ts

import {
  pgTable,
  text,
  boolean,
  integer,
  timestamp,
  primaryKey,
  uuid,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ────────────────────────────────────────────────────

export const contentTypeEnum = pgEnum("content_type", ["text", "url", "file"]);

// ─── NextAuth Tables (standard) ───────────────────────────────
// These follow the NextAuth v5 Drizzle adapter pattern.
// See: https://authjs.dev/getting-started/adapters/drizzle

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  hashedPassword: text("hashed_password"),

  // Devlog-specific fields
  isPro: boolean("is_pro").default(false).notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),

  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

export const accounts = pgTable(
  "accounts",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (table) => [
    primaryKey({ columns: [table.provider, table.providerAccountId] }),
  ]
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.identifier, table.token] }),
  ]
);

// ─── Item Types ───────────────────────────────────────────────

export const itemTypes = pgTable("item_types", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
  color: text("color").notNull(),
  isSystem: boolean("is_system").default(false).notNull(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),

  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Items ────────────────────────────────────────────────────

export const items = pgTable("items", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  contentType: contentTypeEnum("content_type").notNull(),

  // Text content (snippets, prompts, notes, commands)
  content: text("content"),

  // URL content (links)
  url: text("url"),

  // File content (files, images — Pro only)
  fileUrl: text("file_url"),
  fileName: text("file_name"),
  fileSize: integer("file_size"),

  language: text("language"),           // e.g. "typescript", "python" — for syntax highlighting
  isFavorite: boolean("is_favorite").default(false).notNull(),
  isPinned: boolean("is_pinned").default(false).notNull(),

  // Foreign keys
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  itemTypeId: uuid("item_type_id")
    .notNull()
    .references(() => itemTypes.id, { onDelete: "restrict" }),

  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Collections ──────────────────────────────────────────────

export const collections = pgTable("collections", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  isFavorite: boolean("is_favorite").default(false).notNull(),

  defaultTypeId: uuid("default_type_id").references(() => itemTypes.id),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Tags ─────────────────────────────────────────────────────

export const tags = pgTable("tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

// ─── Join Tables ──────────────────────────────────────────────

export const itemCollections = pgTable(
  "item_collections",
  {
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id, { onDelete: "cascade" }),
    collectionId: uuid("collection_id")
      .notNull()
      .references(() => collections.id, { onDelete: "cascade" }),
    addedAt: timestamp("added_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.itemId, table.collectionId] }),
  ]
);

export const itemTags = pgTable(
  "item_tags",
  {
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id, { onDelete: "cascade" }),
    tagId: uuid("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => [
    primaryKey({ columns: [table.itemId, table.tagId] }),
  ]
);

// ─── Relations ────────────────────────────────────────────────

export const usersRelations = relations(users, ({ many }) => ({
  items: many(items),
  collections: many(collections),
  itemTypes: many(itemTypes),
  tags: many(tags),
  accounts: many(accounts),
  sessions: many(sessions),
}));

export const itemTypesRelations = relations(itemTypes, ({ one, many }) => ({
  user: one(users, { fields: [itemTypes.userId], references: [users.id] }),
  items: many(items),
}));

export const itemsRelations = relations(items, ({ one, many }) => ({
  user: one(users, { fields: [items.userId], references: [users.id] }),
  itemType: one(itemTypes, { fields: [items.itemTypeId], references: [itemTypes.id] }),
  itemCollections: many(itemCollections),
  itemTags: many(itemTags),
}));

export const collectionsRelations = relations(collections, ({ one, many }) => ({
  user: one(users, { fields: [collections.userId], references: [users.id] }),
  defaultType: one(itemTypes, { fields: [collections.defaultTypeId], references: [itemTypes.id] }),
  itemCollections: many(itemCollections),
}));

export const tagsRelations = relations(tags, ({ one, many }) => ({
  user: one(users, { fields: [tags.userId], references: [users.id] }),
  itemTags: many(itemTags),
}));

export const itemCollectionsRelations = relations(itemCollections, ({ one }) => ({
  item: one(items, { fields: [itemCollections.itemId], references: [items.id] }),
  collection: one(collections, { fields: [itemCollections.collectionId], references: [collections.id] }),
}));

export const itemTagsRelations = relations(itemTags, ({ one }) => ({
  item: one(items, { fields: [itemTags.itemId], references: [items.id] }),
  tag: one(tags, { fields: [itemTags.tagId], references: [tags.id] }),
}));
```

### System Item Types (Seed Data)

These are created on first deploy and cannot be modified or deleted by users.

```typescript
// src/db/seed.ts

const systemTypes = [
  { name: "snippet",  icon: "Code",       color: "#3b82f6", isSystem: true },  // Blue
  { name: "prompt",   icon: "Sparkles",   color: "#8b5cf6", isSystem: true },  // Purple
  { name: "command",  icon: "Terminal",    color: "#f97316", isSystem: true },  // Orange
  { name: "note",     icon: "StickyNote",  color: "#fde047", isSystem: true },  // Yellow
  { name: "file",     icon: "File",        color: "#6b7280", isSystem: true },  // Gray (Pro)
  { name: "image",    icon: "Image",       color: "#ec4899", isSystem: true },  // Pink (Pro)
  { name: "link",     icon: "Link",        color: "#10b981", isSystem: true },  // Emerald
];
```

---

## Features

### A. Items & Item Types

Each item belongs to exactly one type. Types determine the content model:

| Type | Content Model | Icon | Color | Tier |
|---|---|---|---|---|
| **Snippet** | `text` — code with optional `language` | `Code` | `#3b82f6` Blue | Free |
| **Prompt** | `text` — AI prompt/system message | `Sparkles` | `#8b5cf6` Purple | Free |
| **Command** | `text` — terminal/CLI command | `Terminal` | `#f97316` Orange | Free |
| **Note** | `text` — markdown notes | `StickyNote` | `#fde047` Yellow | Free |
| **Link** | `url` — external URL with description | `Link` | `#10b981` Emerald | Free |
| **File** | `file` — uploaded file (R2) | `File` | `#6b7280` Gray | **Pro** |
| **Image** | `file` — uploaded image (R2) | `Image` | `#ec4899` Pink | **Pro** |

Items open in a **slide-out drawer** for quick access and creation. The sidebar links to each type's filtered view (e.g. `/items/snippets`).

Users can create **custom types** (Pro, future feature).

### B. Collections

Collections are user-created groups that hold items of any type. An item can belong to multiple collections.

**Examples:**
- "React Patterns" → snippets + notes
- "Interview Prep" → snippets + prompts + links
- "Context Files" → files + prompts
- "Python Snippets" → snippets

### C. Search

Full-text search across content, titles, tags, and types. Filters by type, collection, tag, and favorites.

### D. Authentication

| Method | Provider |
|---|---|
| Email/Password | NextAuth Credentials |
| GitHub OAuth | NextAuth GitHub Provider |

### E. Core Features

- Favorite collections and items (⭐)
- Pin items to top of lists (📌)
- Recently used items section
- Import code from file upload
- Markdown editor for text-based types
- File upload to Cloudflare R2 for file types
- Export data (JSON / ZIP) — Pro only
- Dark mode (default) with light mode toggle
- Add/remove items to/from multiple collections
- View which collections an item belongs to

### F. AI Features (Pro Only)

| Feature | Description |
|---|---|
| **Auto-tag suggestions** | AI analyzes content and suggests relevant tags |
| **Summarize** | Generate a short summary of any item's content |
| **Explain This Code** | AI explains what a code snippet does |
| **Prompt Optimizer** | Rewrite and improve AI prompts for better results |

All AI calls go through `/api/ai/*` routes using `gpt-5-nano`.

---

## UI/UX

### Design Principles

- Modern, minimal, developer-focused
- Dark mode by default, light mode optional
- Clean typography, generous whitespace
- Subtle borders and shadows
- Syntax highlighting for code blocks
- Inspired by: **Notion**, **Linear**, **Raycast**

### Layout

```
┌─────────────────────────────────────────────────────────────┐
│  ┌──────────┐  ┌─────────────────────────────────────────┐  │
│  │          │  │              MAIN CONTENT               │  │
│  │ SIDEBAR  │  │                                         │  │
│  │          │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐   │  │
│  │ Types    │  │  │ Collect │ │ Collect │ │ Collect │   │  │
│  │ ─────── │  │  │  Card   │ │  Card   │ │  Card   │   │  │
│  │ Snippets │  │  └─────────┘ └─────────┘ └─────────┘   │  │
│  │ Prompts  │  │                                         │  │
│  │ Commands │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐   │  │
│  │ Notes    │  │  │  Item   │ │  Item   │ │  Item   │   │  │
│  │ Links    │  │  │  Card   │ │  Card   │ │  Card   │   │  │
│  │ Files 🔒 │  │  └─────────┘ └─────────┘ └─────────┘   │  │
│  │ Images🔒 │  │                                         │  │
│  │          │  │                                         │  │
│  │ ─────── │  │                                         │  │
│  │ Latest   │  │                                         │  │
│  │ Collect. │  │                                         │  │
│  │          │  │                                         │  │
│  └──────────┘  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

- **Sidebar** — Collapsible. Shows item types with links, latest collections. Becomes a drawer on mobile.
- **Main** — Grid of color-coded collection cards (background tinted by dominant type) and item cards (border colored by type).
- **Drawer** — Items open in a slide-out drawer for quick viewing and editing.

### Micro-interactions

- Smooth transitions on navigation and drawer open/close
- Hover states on cards (subtle scale/shadow)
- Toast notifications for CRUD actions
- Loading skeletons while data fetches

### Responsive

Desktop-first layout. On mobile, sidebar collapses into a hamburger drawer.

### Screenshots

Refer to the screenshots below as a base for the dashboard UI. It does not have to be exact. Use it as a reference:

- @context/screenshots/dashboard-ui-main.png
- @context/screenshots/dashboard-ui-drawer.png

---

## Monetization

### Freemium Model

| | **Free** | **Pro** ($8/mo · $72/yr) |
|---|---|---|
| Items | 50 total | Unlimited |
| Collections | 3 | Unlimited |
| Types | System (excl. file/image) | All + custom (future) |
| Search | Basic | Full |
| File/Image uploads | ❌ | ✅ (Cloudflare R2) |
| AI features | ❌ | ✅ |
| Export (JSON/ZIP) | ❌ | ✅ |
| Support | Community | Priority |

> **Dev note:** During development, all users have access to all features. Pro gating will be enforced at launch via the `isPro` flag and Stripe subscription status.

### Stripe Integration

- `stripeCustomerId` and `stripeSubscriptionId` on the User model
- Webhook listener at `/api/stripe/webhook` for subscription lifecycle events
- Checkout via Stripe Checkout Sessions
- Customer portal for self-service billing management

---

## Useful Links

| Resource | URL |
|---|---|
| Next.js 16 Docs | <https://nextjs.org/docs> |
| React 19 Docs | <https://react.dev> |
| Drizzle ORM | <https://orm.drizzle.team> |
| Drizzle + Neon Setup | <https://orm.drizzle.team/docs/get-started/neon-new> |
| Drizzle Migrations | <https://orm.drizzle.team/docs/migrations> |
| NextAuth v5 | <https://authjs.dev> |
| NextAuth Drizzle Adapter | <https://authjs.dev/getting-started/adapters/drizzle> |
| shadcn/ui Components | <https://ui.shadcn.com> |
| Tailwind CSS v4 | <https://tailwindcss.com> |
| Cloudflare R2 | <https://developers.cloudflare.com/r2> |
| Neon Serverless Postgres | <https://neon.tech/docs> |
| Stripe Billing | <https://docs.stripe.com/billing> |
| OpenAI API | <https://platform.openai.com/docs> |
| Lucide Icons | <https://lucide.dev/icons> |
