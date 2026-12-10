import { readdir, readFile, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
const root = resolve("out");
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name),
    ),
  );
  return files.flat();
}
const pages = (await walk(root)).filter((p) => p.endsWith(".html"));
const missing = new Set();
for (const file of pages) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(
    /(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g,
  )) {
    const path = decodeURI(match[1]);
    let target = join(root, path);
    try {
      if ((await stat(target)).isDirectory())
        target = join(target, "index.html");
      await stat(target);
    } catch {
      missing.add(path);
    }
  }
}
if (missing.size) {
  console.error("Broken internal export references:", [...missing]);
  process.exitCode = 1;
} else
  console.log(
    `Export integrity: ${pages.length} HTML pages, all internal routes and assets resolve.`,
  );
