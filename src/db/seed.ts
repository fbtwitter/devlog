import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle({ client: sql, schema });

// ─── System Item Types ───────────────────────────────────────

const systemTypes = [
  { name: "snippet", icon: "Code", color: "#3b82f6" },
  { name: "prompt", icon: "Sparkles", color: "#8b5cf6" },
  { name: "command", icon: "Terminal", color: "#f97316" },
  { name: "note", icon: "StickyNote", color: "#fde047" },
  { name: "file", icon: "File", color: "#6b7280" },
  { name: "image", icon: "Image", color: "#ec4899" },
  { name: "link", icon: "Link", color: "#10b981" },
] as const;

// ─── Helper ──────────────────────────────────────────────────

function typeId(
  types: Record<string, string>,
  name: (typeof systemTypes)[number]["name"],
) {
  return types[name];
}

// ─── Main ────────────────────────────────────────────────────

async function seed() {
  console.log("🌱 Seeding database...\n");

  // --- Clear existing data (order matters for FK constraints) ---
  console.log("Clearing existing data...");
  await db.delete(schema.itemTags);
  await db.delete(schema.itemCollections);
  await db.delete(schema.items);
  await db.delete(schema.tags);
  await db.delete(schema.collections);
  await db.delete(schema.itemTypes);
  await db.delete(schema.sessions);
  await db.delete(schema.accounts);
  await db.delete(schema.users);

  // --- User ---
  console.log("Creating demo user...");
  const hashedPassword = await hash("12345678", 12);
  const [user] = await db
    .insert(schema.users)
    .values({
      name: "Demo User",
      email: "demo@devlog.io",
      hashedPassword,
      isPro: false,
      emailVerified: new Date(),
    })
    .returning({ id: schema.users.id });

  const userId = user.id;

  // --- Item Types ---
  console.log("Creating system item types...");
  const insertedTypes = await db
    .insert(schema.itemTypes)
    .values(systemTypes.map((t) => ({ ...t, isSystem: true })))
    .returning({ id: schema.itemTypes.id, name: schema.itemTypes.name });

  const types: Record<string, string> = {};
  for (const t of insertedTypes) {
    types[t.name] = t.id;
  }

  // --- Tags ---
  console.log("Creating tags...");
  const tagNames = [
    "react",
    "typescript",
    "hooks",
    "patterns",
    "ai",
    "prompt-engineering",
    "docker",
    "ci-cd",
    "git",
    "shell",
    "css",
    "tailwind",
    "design",
    "productivity",
    "devops",
  ];
  const insertedTags = await db
    .insert(schema.tags)
    .values(tagNames.map((name) => ({ name, userId })))
    .returning({ id: schema.tags.id, name: schema.tags.name });

  const tagMap: Record<string, string> = {};
  for (const t of insertedTags) {
    tagMap[t.name] = t.id;
  }

  // --- Collections ---
  console.log("Creating collections...");

  const [reactPatterns] = await db
    .insert(schema.collections)
    .values({
      name: "React Patterns",
      description: "Reusable React patterns and hooks",
      isFavorite: true,
      defaultTypeId: typeId(types, "snippet"),
      userId,
    })
    .returning({ id: schema.collections.id });

  const [aiWorkflows] = await db
    .insert(schema.collections)
    .values({
      name: "AI Workflows",
      description: "AI prompts and workflow automations",
      isFavorite: false,
      defaultTypeId: typeId(types, "prompt"),
      userId,
    })
    .returning({ id: schema.collections.id });

  const [devops] = await db
    .insert(schema.collections)
    .values({
      name: "DevOps",
      description: "Infrastructure and deployment resources",
      isFavorite: false,
      userId,
    })
    .returning({ id: schema.collections.id });

  const [terminalCommands] = await db
    .insert(schema.collections)
    .values({
      name: "Terminal Commands",
      description: "Useful shell commands for everyday development",
      isFavorite: true,
      defaultTypeId: typeId(types, "command"),
      userId,
    })
    .returning({ id: schema.collections.id });

  const [designResources] = await db
    .insert(schema.collections)
    .values({
      name: "Design Resources",
      description: "UI/UX resources and references",
      isFavorite: false,
      defaultTypeId: typeId(types, "link"),
      userId,
    })
    .returning({ id: schema.collections.id });

  // --- Items ---
  console.log("Creating items...");

  // ── React Patterns (3 snippets) ──

  const [useDebounce] = await db
    .insert(schema.items)
    .values({
      title: "useDebounce Hook",
      description: "Debounce a value with a configurable delay",
      contentType: "text",
      content: `import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}`,
      language: "typescript",
      isFavorite: true,
      isPinned: true,
      userId,
      itemTypeId: typeId(types, "snippet"),
    })
    .returning({ id: schema.items.id });

  const [useLocalStorage] = await db
    .insert(schema.items)
    .values({
      title: "useLocalStorage Hook",
      description:
        "Persist state to localStorage with automatic serialization",
      contentType: "text",
      content: `import { useState, useCallback } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    },
    [key, storedValue],
  );

  return [storedValue, setValue] as const;
}`,
      language: "typescript",
      isFavorite: false,
      userId,
      itemTypeId: typeId(types, "snippet"),
    })
    .returning({ id: schema.items.id });

  const [compoundComponent] = await db
    .insert(schema.items)
    .values({
      title: "Compound Component Pattern",
      description: "Context-based compound components with TypeScript",
      contentType: "text",
      content: `import { createContext, useContext, type ReactNode } from "react";

interface AccordionContextValue {
  openItem: string | null;
  toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("useAccordion must be used within <Accordion>");
  return ctx;
}

function Item({ id, children }: { id: string; children: ReactNode }) {
  const { openItem, toggle } = useAccordion();
  return (
    <div>
      <button onClick={() => toggle(id)}>Toggle</button>
      {openItem === id && <div>{children}</div>}
    </div>
  );
}

export const Accordion = { Root: AccordionContext.Provider, Item };`,
      language: "typescript",
      userId,
      itemTypeId: typeId(types, "snippet"),
    })
    .returning({ id: schema.items.id });

  // ── AI Workflows (3 prompts) ──

  const [codeReview] = await db
    .insert(schema.items)
    .values({
      title: "Code Review Prompt",
      description: "Thorough code review with actionable feedback",
      contentType: "text",
      content: `Review the following code and provide feedback on:

1. **Correctness** — Are there bugs or logic errors?
2. **Security** — Any vulnerabilities (injection, XSS, auth issues)?
3. **Performance** — Unnecessary re-renders, N+1 queries, large bundles?
4. **Readability** — Is the code clear and well-structured?
5. **Best Practices** — Does it follow idiomatic patterns for the language/framework?

For each issue found, provide:
- The specific line or section
- Why it's a problem
- A suggested fix with code

Code to review:
\`\`\`
{paste code here}
\`\`\``,
      isFavorite: true,
      userId,
      itemTypeId: typeId(types, "prompt"),
    })
    .returning({ id: schema.items.id });

  const [docGen] = await db
    .insert(schema.items)
    .values({
      title: "Documentation Generator",
      description: "Generate comprehensive docs from code",
      contentType: "text",
      content: `Analyze the following code and generate documentation that includes:

1. **Overview** — What does this module/function do?
2. **Parameters** — List each parameter with type and description
3. **Return Value** — What is returned and when
4. **Usage Examples** — 2-3 practical examples
5. **Edge Cases** — Known limitations or important notes

Use JSDoc/TSDoc format for the inline docs and markdown for the overview.

Code:
\`\`\`
{paste code here}
\`\`\``,
      userId,
      itemTypeId: typeId(types, "prompt"),
    })
    .returning({ id: schema.items.id });

  const [refactorAssist] = await db
    .insert(schema.items)
    .values({
      title: "Refactoring Assistant",
      description: "Get refactoring suggestions with explanations",
      contentType: "text",
      content: `Analyze this code and suggest refactoring improvements:

Focus on:
- Extracting repeated logic into reusable functions
- Simplifying complex conditionals
- Improving naming for clarity
- Reducing coupling between modules
- Applying relevant design patterns

For each suggestion:
1. Explain what to change and why
2. Show the before and after code
3. Rate the impact (high/medium/low)

Code to refactor:
\`\`\`
{paste code here}
\`\`\``,
      userId,
      itemTypeId: typeId(types, "prompt"),
    })
    .returning({ id: schema.items.id });

  // ── DevOps (1 snippet, 1 command, 2 links) ──

  const [dockerCompose] = await db
    .insert(schema.items)
    .values({
      title: "Docker Compose — Dev Stack",
      description: "PostgreSQL + Redis dev environment",
      contentType: "text",
      content: `version: "3.8"

services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: dev
      POSTGRES_DB: app
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:`,
      language: "yaml",
      isPinned: true,
      userId,
      itemTypeId: typeId(types, "snippet"),
    })
    .returning({ id: schema.items.id });

  const [deployScript] = await db
    .insert(schema.items)
    .values({
      title: "Deploy to Production",
      description: "Build, test, and deploy with zero downtime",
      contentType: "text",
      content:
        "git pull origin main && bun install && bun run build && bun run db:migrate && pm2 reload all",
      language: "bash",
      userId,
      itemTypeId: typeId(types, "command"),
    })
    .returning({ id: schema.items.id });

  const [githubActionsDocs] = await db
    .insert(schema.items)
    .values({
      title: "GitHub Actions Documentation",
      description: "Official CI/CD workflow reference",
      contentType: "url",
      url: "https://docs.github.com/en/actions",
      userId,
      itemTypeId: typeId(types, "link"),
    })
    .returning({ id: schema.items.id });

  const [vercelDocs] = await db
    .insert(schema.items)
    .values({
      title: "Vercel Deployment Docs",
      description: "Deploy Next.js apps to Vercel",
      contentType: "url",
      url: "https://vercel.com/docs",
      userId,
      itemTypeId: typeId(types, "link"),
    })
    .returning({ id: schema.items.id });

  // ── Terminal Commands (4 commands) ──

  const [gitInteractive] = await db
    .insert(schema.items)
    .values({
      title: "Git Interactive Rebase",
      description: "Squash, reorder, or edit recent commits",
      contentType: "text",
      content: "git rebase -i HEAD~5",
      language: "bash",
      isFavorite: true,
      userId,
      itemTypeId: typeId(types, "command"),
    })
    .returning({ id: schema.items.id });

  const [dockerCleanup] = await db
    .insert(schema.items)
    .values({
      title: "Docker Cleanup",
      description: "Remove all stopped containers, unused images, and volumes",
      contentType: "text",
      content:
        "docker system prune -af --volumes && docker volume prune -f",
      language: "bash",
      userId,
      itemTypeId: typeId(types, "command"),
    })
    .returning({ id: schema.items.id });

  const [processFinder] = await db
    .insert(schema.items)
    .values({
      title: "Find Process on Port",
      description: "Find and optionally kill a process using a specific port",
      contentType: "text",
      content: "lsof -i :3000 | grep LISTEN\n# Kill it:\nkill -9 $(lsof -t -i :3000)",
      language: "bash",
      userId,
      itemTypeId: typeId(types, "command"),
    })
    .returning({ id: schema.items.id });

  const [bunOutdated] = await db
    .insert(schema.items)
    .values({
      title: "Check Outdated Packages",
      description: "List outdated dependencies and update interactively",
      contentType: "text",
      content: "bun outdated\n# Update all:\nbun update --latest",
      language: "bash",
      userId,
      itemTypeId: typeId(types, "command"),
    })
    .returning({ id: schema.items.id });

  // ── Design Resources (4 links) ──

  const [tailwindDocs] = await db
    .insert(schema.items)
    .values({
      title: "Tailwind CSS Documentation",
      description: "Official Tailwind CSS utility reference",
      contentType: "url",
      url: "https://tailwindcss.com/docs",
      isFavorite: true,
      userId,
      itemTypeId: typeId(types, "link"),
    })
    .returning({ id: schema.items.id });

  const [shadcnUi] = await db
    .insert(schema.items)
    .values({
      title: "shadcn/ui Components",
      description: "Accessible component primitives for React",
      contentType: "url",
      url: "https://ui.shadcn.com",
      userId,
      itemTypeId: typeId(types, "link"),
    })
    .returning({ id: schema.items.id });

  const [radixPrimitives] = await db
    .insert(schema.items)
    .values({
      title: "Radix UI Primitives",
      description: "Unstyled, accessible UI component primitives",
      contentType: "url",
      url: "https://www.radix-ui.com/primitives",
      userId,
      itemTypeId: typeId(types, "link"),
    })
    .returning({ id: schema.items.id });

  const [lucideIcons] = await db
    .insert(schema.items)
    .values({
      title: "Lucide Icons",
      description: "Beautiful, consistent open-source icon library",
      contentType: "url",
      url: "https://lucide.dev/icons",
      userId,
      itemTypeId: typeId(types, "link"),
    })
    .returning({ id: schema.items.id });

  // --- Item ↔ Collection Links ---
  console.log("Linking items to collections...");

  await db.insert(schema.itemCollections).values([
    // React Patterns
    { itemId: useDebounce.id, collectionId: reactPatterns.id },
    { itemId: useLocalStorage.id, collectionId: reactPatterns.id },
    { itemId: compoundComponent.id, collectionId: reactPatterns.id },
    // AI Workflows
    { itemId: codeReview.id, collectionId: aiWorkflows.id },
    { itemId: docGen.id, collectionId: aiWorkflows.id },
    { itemId: refactorAssist.id, collectionId: aiWorkflows.id },
    // DevOps
    { itemId: dockerCompose.id, collectionId: devops.id },
    { itemId: deployScript.id, collectionId: devops.id },
    { itemId: githubActionsDocs.id, collectionId: devops.id },
    { itemId: vercelDocs.id, collectionId: devops.id },
    // Terminal Commands
    { itemId: gitInteractive.id, collectionId: terminalCommands.id },
    { itemId: dockerCleanup.id, collectionId: terminalCommands.id },
    { itemId: processFinder.id, collectionId: terminalCommands.id },
    { itemId: bunOutdated.id, collectionId: terminalCommands.id },
    // Design Resources
    { itemId: tailwindDocs.id, collectionId: designResources.id },
    { itemId: shadcnUi.id, collectionId: designResources.id },
    { itemId: radixPrimitives.id, collectionId: designResources.id },
    { itemId: lucideIcons.id, collectionId: designResources.id },
  ]);

  // --- Item ↔ Tag Links ---
  console.log("Tagging items...");

  await db.insert(schema.itemTags).values([
    // React Patterns
    { itemId: useDebounce.id, tagId: tagMap["react"] },
    { itemId: useDebounce.id, tagId: tagMap["hooks"] },
    { itemId: useDebounce.id, tagId: tagMap["typescript"] },
    { itemId: useLocalStorage.id, tagId: tagMap["react"] },
    { itemId: useLocalStorage.id, tagId: tagMap["hooks"] },
    { itemId: compoundComponent.id, tagId: tagMap["react"] },
    { itemId: compoundComponent.id, tagId: tagMap["patterns"] },
    { itemId: compoundComponent.id, tagId: tagMap["typescript"] },
    // AI Workflows
    { itemId: codeReview.id, tagId: tagMap["ai"] },
    { itemId: codeReview.id, tagId: tagMap["prompt-engineering"] },
    { itemId: docGen.id, tagId: tagMap["ai"] },
    { itemId: docGen.id, tagId: tagMap["prompt-engineering"] },
    { itemId: refactorAssist.id, tagId: tagMap["ai"] },
    { itemId: refactorAssist.id, tagId: tagMap["productivity"] },
    // DevOps
    { itemId: dockerCompose.id, tagId: tagMap["docker"] },
    { itemId: dockerCompose.id, tagId: tagMap["devops"] },
    { itemId: deployScript.id, tagId: tagMap["ci-cd"] },
    { itemId: deployScript.id, tagId: tagMap["devops"] },
    { itemId: githubActionsDocs.id, tagId: tagMap["ci-cd"] },
    { itemId: vercelDocs.id, tagId: tagMap["devops"] },
    // Terminal Commands
    { itemId: gitInteractive.id, tagId: tagMap["git"] },
    { itemId: gitInteractive.id, tagId: tagMap["shell"] },
    { itemId: dockerCleanup.id, tagId: tagMap["docker"] },
    { itemId: dockerCleanup.id, tagId: tagMap["shell"] },
    { itemId: processFinder.id, tagId: tagMap["shell"] },
    { itemId: processFinder.id, tagId: tagMap["productivity"] },
    { itemId: bunOutdated.id, tagId: tagMap["shell"] },
    { itemId: bunOutdated.id, tagId: tagMap["productivity"] },
    // Design Resources
    { itemId: tailwindDocs.id, tagId: tagMap["tailwind"] },
    { itemId: tailwindDocs.id, tagId: tagMap["css"] },
    { itemId: shadcnUi.id, tagId: tagMap["design"] },
    { itemId: radixPrimitives.id, tagId: tagMap["design"] },
    { itemId: lucideIcons.id, tagId: tagMap["design"] },
  ]);

  console.log("\n✅ Seed complete!");
  console.log(`   User: demo@devlog.io / 12345678`);
  console.log(`   Item types: ${insertedTypes.length}`);
  console.log(`   Tags: ${insertedTags.length}`);
  console.log(`   Collections: 5`);
  console.log(`   Items: 18`);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
