import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle({ client: sql, schema });

async function testSeed() {
  console.log("🔍 Verifying seed data...\n");

  const users = await db.select().from(schema.users);
  console.log(`Users: ${users.length}`);
  for (const u of users) {
    console.log(`  - ${u.name} (${u.email}) isPro=${u.isPro}`);
  }

  const itemTypes = await db.select().from(schema.itemTypes);
  console.log(`\nItem Types: ${itemTypes.length}`);
  for (const t of itemTypes) {
    console.log(`  - ${t.name} (${t.icon}, ${t.color}) system=${t.isSystem}`);
  }

  const tags = await db.select().from(schema.tags);
  console.log(`\nTags: ${tags.length}`);
  console.log(`  ${tags.map((t) => t.name).join(", ")}`);

  const collections = await db.select().from(schema.collections);
  console.log(`\nCollections: ${collections.length}`);
  for (const c of collections) {
    console.log(`  - ${c.name} (fav=${c.isFavorite})`);
  }

  const items = await db.select().from(schema.items);
  console.log(`\nItems: ${items.length}`);
  for (const i of items) {
    console.log(`  - ${i.title} (type=${i.itemTypeId.slice(0, 8)}… fav=${i.isFavorite} pinned=${i.isPinned})`);
  }

  const itemColls = await db.select().from(schema.itemCollections);
  console.log(`\nItem ↔ Collection links: ${itemColls.length}`);

  const itemTagLinks = await db.select().from(schema.itemTags);
  console.log(`Item ↔ Tag links: ${itemTagLinks.length}`);

  console.log("\n✅ Verification complete!");
}

testSeed().catch((err) => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
