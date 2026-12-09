#!/usr/bin/env node
// Generates the folder-based catalog and its embedded, backward-compatible install registry.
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

function installEntry(name) {
  const path = paths.get(name);
  if (!path) throw new Error('Unknown skill in install set: ' + name);
  const skill = join(path, 'SKILL.md');
  if (!existsSync(join(root, skill))) return '- ' + name + ' ' + read(join(path, 'install.md')).trim();
  const frontmatter = read(skill).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  const source = frontmatter.match(/^source:\s*(.*)$/m)?.[1].replace(/^(['"])(.*)\1$/, '$2');
  return '- ' + name + ' ' + path + (source ? ' (' + source + ')' : '');
}

const groups = new Map(Object.entries(JSON.parse(read('tools/install-sets.json'))));
const legacyGroups = new Set(groups.keys());
const bundled = new Set([...groups.values()].flat());
for (const [name, path] of paths) {
  if (bundled.has(name)) continue;
  const parent = dirname(path) + '/';
  const group = legacyGroups.has(parent) ? parent.slice(0, -1) + '/ (individual installs)' : parent;
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(name);
}
const summaries = JSON.parse(read('tools/index-summaries.json'));
for (const name of Object.keys(summaries)) {
  if (!paths.has(name)) throw new Error('Unknown skill in index summaries: ' + name);
}

function fullDescription(name, path) {
  const descriptionFile = join(path, 'description.md');
  const skillFile = join(path, 'SKILL.md');
  let description = '';
  if (existsSync(join(root, descriptionFile))) {
    description = read(descriptionFile).trim();
  } else if (existsSync(join(root, skillFile))) {
    const frontmatter = read(skillFile).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
    const match = frontmatter.match(/^description:[ \t]*(.*)((?:\r?\n[ \t]+.*)*)/m);
    description = match?.[1].trim() || '';
    if (/^[>|][-+]?\d?$/.test(description)) description = match[2].trim();
    description = description.replace(/^(['"])(.*)\1$/, '$2').replace(/\\"/g, '"');
  }
  description = description.replace(/\s+/g, ' ').trim();
  if (!description) throw new Error('Missing index description: ' + name);
  return description;
}

function summary(name, path) {
  if (summaries[name]) return summaries[name];
  const words = fullDescription(name, path).split(' ');
  return words.length > 12 ? words.slice(0, 12).join(' ').replace(/[,;:]$/, '') + '…' : words.join(' ').replace(/\.$/, '');
}

function title(name) {
  const spellings = { ai: 'AI', ui: 'UI', svg: 'SVG', threejs: 'Three.js', wechat: 'WeChat' };
  return name.split('-').map(word => spellings[word] || word[0].toUpperCase() + word.slice(1)).join(' ');
}

const lines = ['# MySkills index', '', '<!-- written by tools/myskills-index.mjs -->',
  'Browse skills by folder. Select a skill to open its files.', ''];

const folderEntries = new Map();
const folders = new Set();
for (const [name, path] of paths) {
  const parent = dirname(path);
  if (!folderEntries.has(parent)) folderEntries.set(parent, []);
  folderEntries.get(parent).push({ name, path });
  for (let folder = parent; folder !== 'skills'; folder = dirname(folder)) folders.add(folder);
}

function renderEntries(folder) {
  const entries = folderEntries.get(folder) || [];
  for (const { name, path } of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const description = summary(name, path);
    lines.push('- [' + name + '](' + path + ') — ' + description);
  }
  if (entries.length) lines.push('');
}
renderEntries('skills');
function renderFolders(parent, depth) {
  const children = [...folders].filter(folder => dirname(folder) === parent).sort();
  for (const folder of children) {
    lines.push('#'.repeat(Math.min(depth, 6)) + ' [' + title(basename(folder)) + '](' + folder + ')', '');
    renderEntries(folder);
    renderFolders(folder, depth + 1);
  }
}
renderFolders('skills', 2);

// Older copies of Add Skill and the bulk installers look up these exact rows and headings.
lines.push('<!-- MySkills install registry. Read the raw Markdown for install commands and bulk sets.', '');
for (const [group, names] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
  lines.push('## ' + group, ...[...names].sort().map(installEntry), '');
}
lines.push('-->', '');
writeFileSync(join(root, 'SKILL-INDEX.md'), lines.join('\n'));
console.log('myskills-index: wrote SKILL-INDEX.md (' + paths.size + ' skills)');

// SKILL-CATALOG.md: full descriptions for skill-router. Core skills load everywhere and
// upkeep skills work only inside MySkills, so both stay out.
const skipped = new Set([...(groups.get('skills/core-skills/') || []), ...JSON.parse(read('tools/catalog-skip.json'))]);
for (const name of skipped) if (!paths.has(name)) throw new Error('Unknown skill in catalog skip list: ' + name);
function arrival(path) {
  if (existsSync(join(root, path, 'install.md'))) return 'command: `' + read(join(path, 'install.md')).trim() + '`';
  if (existsSync(join(root, path, 'upstream.json'))) return 'pointer: `' + path + '`';
  return 'folder: `' + path + '`';
}
const catalog = ['# MySkills skill catalog', '', '<!-- written by tools/myskills-index.mjs -->',
  'Every skill except core and MySkills upkeep skills: name, how it arrives, full description.',
  'Folder: copy it. Pointer: its SKILL.md links the upstream folder at a fixed commit. Command: run it.', ''];
const byFolder = new Map();
for (const [name, path] of paths) {
  if (skipped.has(name)) continue;
  if (!byFolder.has(dirname(path))) byFolder.set(dirname(path), []);
  byFolder.get(dirname(path)).push([name, path]);
}
let listed = 0;
for (const folder of [...byFolder.keys()].sort()) {
  catalog.push('## ' + folder, '');
  for (const [name, path] of byFolder.get(folder).sort(([a], [b]) => a.localeCompare(b))) {
    catalog.push('- **' + name + '** · ' + arrival(path), '  ' + fullDescription(name, path));
    listed++;
  }
  catalog.push('');
}
writeFileSync(join(root, 'SKILL-CATALOG.md'), catalog.join('\n'));
console.log('myskills-index: wrote SKILL-CATALOG.md (' + listed + ' skills)');
