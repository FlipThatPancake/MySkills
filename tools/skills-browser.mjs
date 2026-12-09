// Refresh only the tree in the standalone browser. Preserve its interface and Talkback script.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanSkillFolders } from './skill-folders.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const browser = join(root, 'skills-browser.html');
const { packages } = scanSkillFolders(root);
const paths = new Set(packages);
const children = new Map();
for (const path of packages) {
  for (let current = path; current !== 'skills'; current = dirname(current)) {
    const parent = dirname(current);
    if (!children.has(parent)) children.set(parent, new Set());
    children.get(parent).add(current);
  }
}
const escape = value => value.replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
function render(path) {
  const name = escape(path.split('/').at(-1));
  const label = escape(path);
  const icon = '<span class="folder-icon" aria-hidden="true"></span>';
  const title = '<span class="node-name">' + name + '/</span>';
  if (paths.has(path)) {
    return '<li class="skill-node" data-path="' + label + '"><span id="skill-' + name + '" class="tree-row skill-row" data-comment="' + label + '" title="' + label + '">' + icon + title + '</span></li>';
  }
  const items = [...children.get(path)].sort((a, b) => Number(paths.has(a)) - Number(paths.has(b)) || a.localeCompare(b));
  const id = label.replaceAll('/', '--');
  const open = path === 'skills' ? ' open' : '';
  return '<li class="folder-node" data-path="' + label + '"><details' + open + '><summary id="folder-' + id + '" class="tree-row" data-comment="' + label + '/"><span class="chevron" aria-hidden="true"></span>' + icon + title + '</summary><ul class="branch">' + items.map(render).join('\n') + '</ul></details></li>';
}
const html = readFileSync(browser, 'utf8');
const start = '<!-- skills-tree:start -->';
const end = '<!-- skills-tree:end -->';
const at = html.indexOf(start);
const stop = html.indexOf(end);
if (at < 0 || stop <= at) throw new Error('Missing Skills browser tree markers');
writeFileSync(browser, html.slice(0, at + start.length) + '\n' + render('skills') + '\n' + html.slice(stop));
console.log('skills-browser: refreshed ' + packages.length + ' skill folders');
