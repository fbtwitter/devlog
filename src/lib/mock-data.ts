// Mock data for dashboard UI — replace with real DB queries once implemented

export const mockUser = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  image: null,
  isPro: false,
};

export const mockItemTypes = [
  { id: "type-snippet", name: "snippet", icon: "Code", color: "#3b82f6", count: 24 },
  { id: "type-prompt", name: "prompt", icon: "Sparkles", color: "#8b5cf6", count: 12 },
  { id: "type-command", name: "command", icon: "Terminal", color: "#f97316", count: 18 },
  { id: "type-note", name: "note", icon: "StickyNote", color: "#f59e0b", count: 9 },
  { id: "type-link", name: "link", icon: "Link", color: "#10b981", count: 31 },
  { id: "type-file", name: "file", icon: "File", color: "#94a3b8", count: 5, isPro: true },
  { id: "type-image", name: "image", icon: "Image", color: "#ec4899", count: 3, isPro: true },
];

export const mockCollections = [
  {
    id: "col-1",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    isFavorite: true,
    itemCount: 14,
    typeIds: ["type-snippet", "type-note"],
  },
  {
    id: "col-2",
    name: "AI Prompts Library",
    description: "Curated prompts for dev workflows",
    isFavorite: false,
    itemCount: 8,
    typeIds: ["type-prompt"],
  },
  {
    id: "col-3",
    name: "DevOps Toolkit",
    description: "Deploy scripts, Docker commands, CI/CD",
    isFavorite: false,
    itemCount: 32,
    typeIds: ["type-command", "type-snippet", "type-link"],
  },
  {
    id: "col-4",
    name: "Interview Prep",
    description: "Algorithms, notes and links for interviews",
    isFavorite: false,
    itemCount: 11,
    typeIds: ["type-snippet", "type-note", "type-link"],
  },
  {
    id: "col-5",
    name: "Context Files",
    description: "Project briefs and context docs",
    isFavorite: false,
    itemCount: 0,
    typeIds: ["type-file", "type-prompt"],
  },
  {
    id: "col-6",
    name: "Python Snippets",
    description: "Reusable Python utilities and one-liners",
    isFavorite: false,
    itemCount: 17,
    typeIds: ["type-snippet"],
  },
];

export const mockItems = [
  {
    id: "item-1",
    title: "useDebounce Hook",
    description:
      "A custom hook that delays invoking a function until after wait ms",
    contentType: "text" as const,
    content: `import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])
  return debouncedValue
}`,
    language: "typescript",
    isFavorite: true,
    isPinned: true,
    itemTypeId: "type-snippet",
    tags: ["react", "hooks", "typescript"],
    createdAt: "2026-03-20T10:00:00Z",
    updatedAt: "2026-03-30T14:00:00Z",
  },
  {
    id: "item-2",
    title: "Code Review Prompt",
    description: "Review code for bugs, performance issues and best practices",
    contentType: "text" as const,
    content:
      "Review the following code for bugs, performance issues, and best practices. Suggest improvements. Focus on: readability, edge cases, time complexity.",
    language: null,
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-prompt",
    tags: ["review", "ai"],
    createdAt: "2026-03-18T09:00:00Z",
    updatedAt: "2026-03-28T11:00:00Z",
  },
  {
    id: "item-3",
    title: "Docker Compose — Postgres + Redis",
    description: "Local dev stack with Postgres and Redis",
    contentType: "text" as const,
    content: `services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: secret
    ports:
      - "5432:5432"
  redis:
    image: redis:7
    ports:
      - "6379:6379"`,
    language: "yaml",
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-command",
    tags: ["docker", "postgres", "redis"],
    createdAt: "2026-03-15T08:00:00Z",
    updatedAt: "2026-03-27T16:00:00Z",
  },
  {
    id: "item-4",
    title: "Git — Undo Last Commit",
    description: "Keep changes staged after undoing commit",
    contentType: "text" as const,
    content: "git reset --soft HEAD~1",
    language: "bash",
    isFavorite: false,
    isPinned: true,
    itemTypeId: "type-command",
    tags: ["git"],
    createdAt: "2026-03-10T12:00:00Z",
    updatedAt: "2026-03-26T09:00:00Z",
  },
  {
    id: "item-5",
    title: "Neon DB Setup Notes",
    description: "Steps and gotchas for setting up Neon with Drizzle",
    contentType: "text" as const,
    content:
      "Use `@neondatabase/serverless` driver. Set `ssl: true` in connection string. Run migrations before app starts.",
    language: null,
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-note",
    tags: ["neon", "database"],
    createdAt: "2026-03-12T15:00:00Z",
    updatedAt: "2026-03-25T10:00:00Z",
  },
  {
    id: "item-6",
    title: "Shadcn UI Docs",
    description: "Component library built on Radix + Tailwind",
    contentType: "url" as const,
    content: null,
    url: "https://ui.shadcn.com",
    language: null,
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-link",
    tags: ["ui", "components"],
    createdAt: "2026-03-08T11:00:00Z",
    updatedAt: "2026-03-24T13:00:00Z",
  },
  {
    id: "item-7",
    title: "Zod Validation Pattern",
    description: "Reusable form validation with Zod and React Hook Form",
    contentType: "text" as const,
    content: `const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})`,
    language: "typescript",
    isFavorite: true,
    isPinned: false,
    itemTypeId: "type-snippet",
    tags: ["zod", "validation", "typescript"],
    createdAt: "2026-03-22T14:00:00Z",
    updatedAt: "2026-03-31T08:00:00Z",
  },
  {
    id: "item-8",
    title: "System Prompt Template",
    description: "Base system prompt for coding assistant workflows",
    contentType: "text" as const,
    content:
      "You are a senior software engineer. Provide concise, production-ready code. Follow best practices.",
    language: null,
    isFavorite: false,
    isPinned: true,
    itemTypeId: "type-prompt",
    tags: ["ai", "system-prompt"],
    createdAt: "2026-03-25T10:00:00Z",
    updatedAt: "2026-04-01T09:00:00Z",
  },
  {
    id: "item-9",
    title: "Next.js Middleware Auth Check",
    description: "Protect routes with NextAuth middleware pattern",
    contentType: "text" as const,
    content: `export { auth as middleware } from "@/auth"
export const config = { matcher: ["/dashboard/:path*"] }`,
    language: "typescript",
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-snippet",
    tags: ["nextjs", "auth", "middleware"],
    createdAt: "2026-03-28T16:00:00Z",
    updatedAt: "2026-04-01T12:00:00Z",
  },
  {
    id: "item-10",
    title: "Drizzle Migration Commands",
    description: "Quick reference for Drizzle ORM migration workflow",
    contentType: "text" as const,
    content: "bun drizzle-kit generate && bun drizzle-kit migrate",
    language: "bash",
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-command",
    tags: ["drizzle", "database", "migrations"],
    createdAt: "2026-03-29T09:00:00Z",
    updatedAt: "2026-04-01T15:00:00Z",
  },
  {
    id: "item-11",
    title: "Tailwind v4 Theme Setup",
    description: "Notes on migrating from JS config to CSS @theme directive",
    contentType: "text" as const,
    content:
      "Use @theme inline {} in globals.css. No more tailwind.config.ts. Colors use oklch().",
    language: null,
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-note",
    tags: ["tailwind", "css"],
    createdAt: "2026-03-30T11:00:00Z",
    updatedAt: "2026-04-02T08:00:00Z",
  },
  {
    id: "item-12",
    title: "React 19 Docs",
    description: "Official React 19 documentation and upgrade guide",
    contentType: "url" as const,
    content: null,
    url: "https://react.dev",
    language: null,
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-link",
    tags: ["react", "docs"],
    createdAt: "2026-03-31T10:00:00Z",
    updatedAt: "2026-04-02T10:00:00Z",
  },
];
