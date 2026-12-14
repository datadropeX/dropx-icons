import { readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Load every category file in /icons, in file order. */
export async function loadIcons() {
  const dir = join(ROOT_DIR, 'icons');
  const files = readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
  const categories = [];
  const icons = [];
  const seen = new Map();
  for (const f of files) {
    const mod = await import(pathToFileURL(join(dir, f)).href);
    const { category, icons: list } = mod;
    categories.push({ ...category, count: list.length });
    for (const ic of list) {
      if (seen.has(ic.name)) throw new Error(`Duplicate icon name "${ic.name}" in ${f} and ${seen.get(ic.name)}`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(ic.name)) throw new Error(`Bad icon name "${ic.name}" in ${f}`);
      seen.set(ic.name, f);
      icons.push({ ...ic, category: category.id });
    }
  }
  return { categories, icons };
}
