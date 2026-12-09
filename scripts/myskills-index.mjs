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
const summaries = JSON.parse(read('scripts/index-summaries.json'));
for (const name of Object.keys(summaries)) {
  if (!paths.has(name)) throw new Error('Unknown skill in index summaries: ' + name);
}

function summary(name, path) {
  if (summaries[name]) return summaries[name];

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
    description = description.replace(/^(['"])(.*)\1$/, '$2');
  }
  description = description.replace(/\s+/g, ' ').trim();
  if (!description) throw new Error('Missing index description: ' + name);
  const words = description.split(' ');
  return words.length > 12 ? words.slice(0, 12).join(' ').replace(/[,;:]$/, '') + '…' : description.replace(/\.$/, '');
}

function title(name) {
  const spellings = { ai: 'AI', ui: 'UI', svg: 'SVG', threejs: 'Three.js', wechat: 'WeChat' };
  return name.split('-').map(word => spellings[word] || word[0].toUpperCase() + word.slice(1)).join(' ');
}

const lines = ['# MySkills index', '', '<!-- written by scripts/myskills-index.mjs -->',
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
writeFileSync(join(root, 'INDEX.md'), lines.join('\n'));
console.log('myskills-index: wrote INDEX.md (' + paths.size + ' skills)');
