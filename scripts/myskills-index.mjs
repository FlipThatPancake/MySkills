#!/usr/bin/env node
// Writes INDEX.md: one short line per skill a project can add from this repo, under a heading per folder of skills/
// (name and folder only, so reading it costs few tokens). add-skill and the install skills read it, so a new skill,
// folder or on-demand source needs no other edit.
//   <folder>/<name>/SKILL.md              a skill: copy the folder
//   <folder>/<name>/SKILL.md with source:  a skill from another source: follow the install steps in it
//   <folder>/<name>/install.md            no SKILL.md: a skill installed from its source; the line in install.md is the command
//   node scripts/myskills-index.mjs
import { readFileSync, readdirSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const has = (...p) => existsSync(join(ROOT, ...p));
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');
const header = (text, key) => {
  const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
  const v = (fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm')) || [])[1] || '';
  return v.replace(/^"(.*)"$/, (_, s) => s.replace(/\\"/g, '"')).replace(/^'(.*)'$/, '$1');
};
const isSkill = (dir, n) => has(dir, n, 'SKILL.md') || has(dir, n, 'install.md');
const entry = (dir, n) => {
  const path = join(dir, n);
  if (!has(path, 'SKILL.md')) return `- ${n} ${read(path, 'install.md').trim()}`;
  const source = header(read(path, 'SKILL.md'), 'source');
  return `- ${n} ${path}${source ? ` (${source})` : ''}`;
};
const section = dir => {
  const names = readdirSync(join(ROOT, dir)).filter(n => isSkill(dir, n)).sort();
  return names.length ? [`## ${dir}/`, ...names.map(n => entry(dir, n)), ''] : [];
};

const categories = dir => readdirSync(join(ROOT, dir)).sort()
  .filter(n => n !== 'vendor' && statSync(join(ROOT, dir, n)).isDirectory() && !isSkill(dir, n))
  .flatMap(n => {
    const category = join(dir, n);
    return [category, ...categories(category)];
  });
const folders = categories('skills');
const out = ['# MySkills index', '', '<!-- written by scripts/myskills-index.mjs -->',
  'Format: name, then the folder to copy, or the command to run, or the folder and its source in brackets (run the install steps in its SKILL.md instead of copying).', '',
  ...section('skills'), ...folders.flatMap(section)];
writeFileSync(join(ROOT, 'INDEX.md'), out.join('\n'));
const count = out.filter(l => l.startsWith('- ')).length;
console.log(`myskills-index: wrote INDEX.md (${count} skills in ${folders.length} folders and skills/)`);
