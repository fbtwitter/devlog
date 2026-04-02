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
  { id: "type-note", name: "note", icon: "StickyNote", color: "#fde047", count: 9 },
  { id: "type-link", name: "link", icon: "Link", color: "#10b981", count: 31 },
  { id: "type-file", name: "file", icon: "File", color: "#6b7280", count: 5, isPro: true },
  { id: "type-image", name: "image", icon: "Image", color: "#ec4899", count: 3, isPro: true },
];

export const mockCollections = [
  {
    id: "col-1",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    isFavorite: true,
    itemCount: 14,
  },
  {
    id: "col-2",
    name: "AI Prompts Library",
    description: "Curated prompts for dev workflows",
    isFavorite: false,
    itemCount: 8,
  },
  {
    id: "col-3",
    name: "DevOps Toolkit",
    description: "Deploy scripts, Docker commands, CI/CD",
    isFavorite: false,
    itemCount: 32,
  },
  {
    id: "col-4",
    name: "Interview Prep",
    description: "Algorithms, notes and links for interviews",
    isFavorite: false,
    itemCount: 11,
  },
  {
    id: "col-5",
    name: "Context Files",
    description: "Project briefs and context docs",
    isFavorite: false,
    itemCount: 0,
  },
  {
    id: "col-6",
    name: "Python Snippets",
    description: "Reusable Python utilities and one-liners",
    isFavorite: false,
    itemCount: 17,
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
    isPinned: false,
    itemTypeId: "type-snippet",
    tags: ["react", "hooks", "typescript"],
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
  },
  {
    id: "item-4",
    title: "Git — Undo Last Commit",
    description: "Keep changes staged after undoing commit",
    contentType: "text" as const,
    content: "git reset --soft HEAD~1",
    language: "bash",
    isFavorite: false,
    isPinned: false,
    itemTypeId: "type-command",
    tags: ["git"],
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
  },
];
