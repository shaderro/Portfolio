import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type { Block } from "notion-types";
import { mapNotionImageUrl } from "@/lib/map-notion-image-url";

export const runtime = "nodejs";
export async function GET() {
  const urls = new Set<string>();
  async function scan(dir: string) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) await scan(file);
      else if (/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(file)) {
        urls.add('/' + path.relative(path.join(process.cwd(), 'public'), file).split(path.sep).join('/'));
      }
    }
  }
  await scan(path.join(process.cwd(), "public", "images"));
  // Warm the same stable proxy URLs used by Notion case-study images.
  const cacheDir = path.join(process.cwd(), ".cache", "notion");
  for (const file of await readdir(cacheDir).catch(() => [] as string[])) {
    if (!file.endsWith('.json')) continue;
    try {
      const map = JSON.parse(await readFile(path.join(cacheDir, file), 'utf8'));
      for (const entry of Object.values(map.block ?? {}) as { value?: Block }[]) {
        const block = entry.value;
        if (block?.type !== 'image') continue;
        const source = block.properties?.source?.[0]?.[0];
        const url = mapNotionImageUrl(source, block);
        if (url) urls.add(url);
      }
    } catch { /* A missing or stale cache must not prevent local asset warming. */ }
  }
  return NextResponse.json([...urls], { headers: { 'Cache-Control': 'private, max-age=300' } });
}
