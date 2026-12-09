#!/usr/bin/env node
// Stored third-party skills leave out files matching `skip` in third-party.json.
// Markdown links to those files point at the same file in the source repo at the recorded commit.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, relative, posix } from 'node:path';
import { execSync } from 'node:child_process';

const root = join(dirname(new URL(import.meta.url).pathname), '..');
const glob = g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\//g, '\0A').replace(/\/\*\*$/, '\0B').replace(/\*/g, '[^/]*').replace(/\0A/g, '(?:.*/)?').replace(/\0B/g, '(?:/.*)?') + '$');
const markdown = (dir, out = []) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) markdown(p, out); else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
};
let changed = 0;
for (const manifest of execSync('git ls-files "skills/**/third-party.json"', { cwd: root }).toString().trim().split('\n')) {
  for (const entry of JSON.parse(readFileSync(join(root, manifest), 'utf8')).skills) {
    if (!entry.skip || entry.output || entry.folder.startsWith('vendor/')) continue;
    const skill = join(root, dirname(manifest), entry.folder);
    const skipped = entry.skip.map(glob);
    for (const file of markdown(skill)) {
      const text = readFileSync(file, 'utf8');
      const next = text.replace(/(!?)\[([^\]]*)\]\(([^)\s#]+)(#[^)\s]*)?\)/g, (all, bang, label, target, anchor = '') => {
        if (/^([a-z]+:|\/)/i.test(target) || existsSync(join(dirname(file), target))) return all;
        const inSkill = posix.normalize(relative(skill, join(dirname(file), target)).split('\\').join('/'));
        if (inSkill.startsWith('..') || !skipped.some(re => re.test(inSkill))) return all;
        const upstream = posix.join(entry.path, inSkill);
        const url = bang ? `https://raw.githubusercontent.com/${entry.repo}/${entry.commit}/${upstream}` : `https://github.com/${entry.repo}/blob/${entry.commit}/${upstream}`;
        return `${bang}[${label}](${url}${anchor})`;
      });
      if (next !== text) { writeFileSync(file, next); changed++; }
    }
  }
}
console.log('link-skipped: rewrote links in ' + changed + ' files');
