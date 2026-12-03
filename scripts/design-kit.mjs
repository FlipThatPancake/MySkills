#!/usr/bin/env node
// Writes design/skills/<skill>/ for every entry of the design routers, so one router reference is the only place to edit.
//   a stored skill in the router's vendor/ (single, or a group of skills) is copied whole;
//   any other entry becomes SKILL.md from its reference (`description:` header plus body) with the files it links.
// Then fails if an entry has no folder or design/INDEX.md does not name every folder.
//   node scripts/design-kit.mjs
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync, copyFileSync, rmSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROUTERS = ['web-design-taste', 'web-components', 'web-build', 'design-workflows'];
const OUT = join(ROOT, 'design', 'skills');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const fail = msg => { console.error(`design-kit: ${msg}`); process.exit(1); };

rmSync(OUT, { recursive: true, force: true });
const made = [];
for (const router of ROUTERS) {
  const entries = [...read(join('skills', router, 'SKILL.md')).matchAll(/^- \[([^\]]+)\]\(references\/([\w.-]+\.md)\)/gm)];
  for (const [, name, file] of entries) {
    const stored = join(ROOT, 'skills', router, 'vendor', name);
    if (existsSync(stored)) {
      const group = readdirSync(stored, { withFileTypes: true })
        .filter(d => d.isDirectory() && existsSync(join(stored, d.name, 'SKILL.md'))).map(d => d.name);
      if (existsSync(join(stored, 'SKILL.md'))) { cpSync(stored, join(OUT, name), { recursive: true }); made.push(name); }
      else if (group.length) for (const g of group) {
        cpSync(join(stored, g), join(OUT, g), { recursive: true });
        if (existsSync(join(stored, 'LICENSE'))) copyFileSync(join(stored, 'LICENSE'), join(OUT, g, 'LICENSE'));
        made.push(g);
      }
      else fail(`skills/${router}/vendor/${name} holds no SKILL.md`);
      continue;
    }
    const refs = join('skills', router, 'references');
    const m = read(join(refs, file)).match(/^---\r?\n(description:.*)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) fail(`${refs}/${file} has no description header and no vendor/${name}`);
    const dir = join(OUT, name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), `---\nname: ${name}\n${m[1]}\n---\n\n${m[2].replace(/^\s+/, '')}`);
    for (const [, link] of m[2].matchAll(/\]\(([\w.-]+\.md)\)/g))
      copyFileSync(join(ROOT, refs, link), join(dir, link));
    for (const [script] of m[2].matchAll(/scripts\/[\w.-]+\.\w+/g)) {
      if (!existsSync(join(ROOT, 'skills', router, script))) continue;
      mkdirSync(join(dir, 'scripts'), { recursive: true });
      copyFileSync(join(ROOT, 'skills', router, script), join(dir, script));
    }
    made.push(name);
  }
}

const index = read('design/INDEX.md');
const unnamed = made.filter(n => !index.includes(`\`${n}\``));
if (unnamed.length) fail(`design/INDEX.md does not name: ${unnamed.join(', ')}`);
console.log(`design-kit: wrote design/skills (${made.length} skills: ${made.join(', ')})`);
