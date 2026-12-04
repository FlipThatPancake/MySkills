#!/usr/bin/env node
// Writes INDEX.md: one short line per skill a project can add from this repo (name and folder only, so reading it costs few tokens).
// add-skill reads it, so a new skill, router entry or on-demand source needs no other edit.
//   skills/<name>             a skill: copy the folder
//   design/routers/<name>     a router: copy the folder; its entries have folders in design/skills
//   design/skills/<name>      an entry on its own: copy the folder, or, when its router reference has a `source:` header, follow the install command in it
// Run after design-kit.mjs, which writes design/skills.
//   node scripts/myskills-index.mjs
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const fail = msg => { console.error(`myskills-index: ${msg}`); process.exit(1); };
const folders = dir => existsSync(join(ROOT, dir))
  ? readdirSync(join(ROOT, dir)).filter(n => existsSync(join(ROOT, dir, n, 'SKILL.md'))).sort() : [];
const header = (text, key) => {
  const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
  const v = (fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm')) || [])[1] || '';
  return v.replace(/^"(.*)"$/, (_, s) => s.replace(/\\"/g, '"')).replace(/^'(.*)'$/, '$1');
};
const line = (name, path, extra = '') => `- ${name} ${path}${extra}`;

const sources = new Map(), members = new Map();
for (const router of folders('design/routers')) {
  const base = join('design/routers', router);
  members.set(router, []);
  for (const [, name, file] of read(join(base, 'SKILL.md')).matchAll(/^- \[([^\]]+)\]\(references\/([\w.-]+\.md)\)/gm)) {
    members.get(router).push(name);
    const source = header(read(join(base, 'references', file)), 'source');
    if (source) sources.set(name, source);
  }
}

const singles = folders('design/skills');
for (const n of [...members.values()].flat())
  if (!singles.includes(n)) fail(`router entry ${n} has no folder in design/skills (run design-kit.mjs first)`);

const out = ['# MySkills index', '', '<!-- written by scripts/myskills-index.mjs -->',
  'Format: name folder.', '',
  '## Skills: copy the folder',
  ...folders('skills').map(n => line(n, join('skills', n))), '',
  '## Routers (entries in brackets): copy the folder to add them all, or add one entry from the lists below',
  ...folders('design/routers').map(n => line(n, join('design/routers', n), ` (${members.get(n).join(', ')})`)), '',
  '## Router entries: copy the folder',
  ...singles.filter(n => !sources.has(n)).map(n => line(n, join('design/skills', n))), '',
  '## Router entries from another source (in brackets): do not copy; the folder holds the install command',
  ...singles.filter(n => sources.has(n)).map(n => line(n, join('design/skills', n), ` (${sources.get(n)})`)), ''];
writeFileSync(join(ROOT, 'INDEX.md'), out.join('\n'));
console.log(`myskills-index: wrote INDEX.md (${folders('skills').length} skills, ${members.size} routers, ${singles.length} entries)`);
