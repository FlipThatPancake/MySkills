#!/usr/bin/env node
// Refreshes generated skills from vendor mirrors listed in third-party.json.
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync, copyFileSync, rmSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanSkillFolders } from './skill-folders.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const done = [];
const { categories } = scanSkillFolders(ROOT);
const pairs = categories.flatMap(path => {
  const manifest = join(ROOT, path, 'third-party.json');
  if (!existsSync(manifest)) return [];
  return JSON.parse(readFileSync(manifest, 'utf8')).skills
    .filter(entry => entry.output)
    .map(entry => ({ src: join(ROOT, path, entry.folder), out: join(ROOT, path, entry.output) }));
});
for (const { src, out } of pairs) {
  const name = out.split('/').at(-1);
  if (existsSync(join(src, 'SKILL.md'))) { cpSync(src, out, { recursive: true }); done.push(name); continue; }
  const rdir = join(out, 'references');
  rmSync(rdir, { recursive: true, force: true });
  mkdirSync(rdir, { recursive: true });
  for (const g of readdirSync(src, { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(join(src, d.name, 'SKILL.md'))).map(d => d.name)) {
    const text = readFileSync(join(src, g, 'SKILL.md'), 'utf8');
    const body = (text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*)$/) || [])[1] ?? text;
    writeFileSync(join(rdir, `${g}.md`), body.replace(/^\s+/, ''));
    for (const f of readdirSync(join(src, g)).filter(f => f !== 'SKILL.md')) copyFileSync(join(src, g, f), join(rdir, f));
  }
  if (existsSync(join(src, 'LICENSE'))) copyFileSync(join(src, 'LICENSE'), join(out, 'LICENSE'));
  done.push(name);
}
console.log(`vendor-sync: refreshed ${done.join(', ')}`);
