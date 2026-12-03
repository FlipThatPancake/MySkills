#!/usr/bin/env node
// Writes design/skills/<entry>/ for every router reference that has a `description:` header,
// so one reference is the only place to edit. A stored skill of the same name in the router's vendor/ is copied whole instead. Then checks that design/INDEX.md names every router entry.
//   node scripts/design-kit.mjs
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync, copyFileSync, rmSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROUTERS = ['web-design-taste', 'web-components', 'web-build', 'design-workflows'];
const OUT = join(ROOT, 'design', 'skills');
const read = p => readFileSync(join(ROOT, p), 'utf8');

rmSync(OUT, { recursive: true, force: true });
const made = [];
for (const router of ROUTERS) {
  const refs = join('skills', router, 'references');
  for (const file of readdirSync(join(ROOT, refs)).filter(f => f.endsWith('.md')).sort()) {
    const m = read(join(refs, file)).match(/^---\r?\n(description:.*)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) continue;
    const name = file.replace(/\.md$/, '');
    const dir = join(OUT, name);
    mkdirSync(dir, { recursive: true });
    const stored = join(ROOT, 'skills', router, 'vendor', name);
    if (existsSync(stored)) { cpSync(stored, dir, { recursive: true }); made.push(name); continue; }
    writeFileSync(join(dir, 'SKILL.md'), `---\nname: ${name}\n${m[1]}\n---\n\n${m[2].replace(/^\s+/, '')}`);
    for (const [, link] of m[2].matchAll(/\]\(([\w.-]+\.md)\)/g))
      copyFileSync(join(ROOT, refs, link), join(dir, link));
    for (const [script] of m[2].matchAll(/scripts\/[\w.-]+\.\w+/g)) {
      mkdirSync(join(dir, 'scripts'), { recursive: true });
      copyFileSync(join(ROOT, 'skills', router, script), join(dir, script));
    }
    made.push(name);
  }
}

const index = read('design/INDEX.md');
const missing = ROUTERS.flatMap(router =>
  [...read(join('skills', router, 'SKILL.md')).matchAll(/^- \[([^\]]+)\]\(references\//gm)].map(x => x[1]))
  .filter(entry => !index.includes(entry));
if (missing.length) {
  console.error(`design-kit: design/INDEX.md does not name: ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`design-kit: wrote design/skills (${made.length} entries: ${made.join(', ')})`);
