#!/usr/bin/env node
// Refreshes the skills built from stored third-party copies (design/vendor/, blender/vendor/ and threejs/vendor/, listed in each folder's third-party.json).
// Run after update-skills swaps a vendor folder. Every other design, blender or threejs skill is edited by hand in its own folder.
//   a vendor folder with its own SKILL.md is copied whole to <top>/<name>;
//   a vendor folder holding several skills keeps its hand-written <top>/<name>/SKILL.md, and its references/ is rebuilt (one file per member).
//   node scripts/vendor-sync.mjs
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync, copyFileSync, rmSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const done = [];
const pairs = ['design', 'blender', 'threejs'].filter(t => existsSync(join(ROOT, t, 'vendor')))
  .flatMap(t => readdirSync(join(ROOT, t, 'vendor')).map(name => [t, name]));
for (const [top, name] of pairs) {
  const src = join(ROOT, top, 'vendor', name), out = join(ROOT, top, name);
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
