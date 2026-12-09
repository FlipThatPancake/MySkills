#!/usr/bin/env node
// Generates the install registry. Legacy bulk groups use the stable names in install-sets.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanSkillFolders } from './skill-folders.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(join(root, path), 'utf8');
const { packages } = scanSkillFolders(root);
const paths = new Map();
for (const path of packages) {
  const name = basename(path);
  if (paths.has(name)) throw new Error('Duplicate skill: ' + name);
  paths.set(name, path);
}

function entry(name) {
  const path = paths.get(name);
  if (!path) throw new Error('Unknown skill in install set: ' + name);
  const skill = join(path, 'SKILL.md');
  if (!existsSync(join(root, skill))) return '- ' + name + ' ' + read(join(path, 'install.md')).trim();
  const frontmatter = read(skill).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  const source = frontmatter.match(/^source:\s*(.*)$/m)?.[1].replace(/^(['"])(.*)\1$/, '$2');
  return '- ' + name + ' ' + path + (source ? ' (' + source + ')' : '');
}

const groups = new Map(Object.entries(JSON.parse(read('scripts/install-sets.json'))));
const legacyGroups = new Set(groups.keys());
const bundled = new Set([...groups.values()].flat());
for (const [name, path] of paths) {
  if (bundled.has(name)) continue;
  const parent = dirname(path) + '/';
  const group = legacyGroups.has(parent) ? parent.slice(0, -1) + '/ (individual installs)' : parent;
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(name);
}
const lines = ['# MySkills index', '', '<!-- written by scripts/myskills-index.mjs -->',
  'Format: name, then the folder to copy, or the command to run, or the folder and its source in brackets (run the install steps in its SKILL.md instead of copying).', ''];
for (const [group, names] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
  lines.push('## ' + group, ...[...names].sort().map(entry), '');
}
writeFileSync(join(root, 'INDEX.md'), lines.join('\n'));
console.log('myskills-index: wrote INDEX.md (' + paths.size + ' skills)');
