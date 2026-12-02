/**
 * One-off: replaces the injection-style photos (img1, img2, img4, img5) in stored content.
 *   npx tsx scripts/remove-injection-images.ts
 */
import { config } from "dotenv";
import mongoose from "mongoose";

config({ path: ".env.local" });
config();

const MAP: Record<string, string> = {
  "/images/img1.webp": "/images/img6.webp",
  "/images/img2.webp": "/images/img3.webp",
  "/images/img4.webp": "/images/img6.webp",
  "/images/img5.webp": "/images/service1.webp",
};

function swap(v: unknown): unknown {
  if (typeof v === "string") return MAP[v] ?? v;
  if (Array.isArray(v)) return v.map(swap);
  if (v && typeof v === "object" && !(v instanceof mongoose.Types.ObjectId) && !(v instanceof Date)) {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x)]));
  }
  return v;
}

async function main() {
  await mongoose.connect(process.env.MONGODB_URI!);
  const db = mongoose.connection.db!;
  for (const c of await db.listCollections().toArray()) {
    const col = db.collection(c.name);
    for (const doc of await col.find({}).toArray()) {
      if (!/\/images\/img[1245]\.webp/.test(JSON.stringify(doc))) continue;
      const { _id, ...rest } = doc;
      await col.replaceOne({ _id }, swap(rest) as Record<string, unknown>);
      console.log(`  updated ${c.name} ${_id}`);
    }
  }
  await mongoose.disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });
