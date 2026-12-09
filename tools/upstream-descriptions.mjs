#!/usr/bin/env node
// Pointer skills (folders with upstream.json) copy their upstream SKILL.md description and
// point their links at the ref in upstream.json. Run after adding a pointer or changing its commit.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanSkillFolders } from './skill-folders.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { packages } = scanSkillFolders(root);
let changed = 0;
const failed = [];
for (const path of packages) {
  const pointer = join(root, path, 'upstream.json');
  if (!existsSync(pointer)) continue;
  const url = JSON.parse(readFileSync(pointer, 'utf8')).url;
  const match = url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/tree\/([^/]+)(?:\/(.+))?$/);
  if (!match) { failed.push(path + ': unrecognized url ' + url); continue; }
  const [, repo, ref, folder] = match;
  const response = await fetch('https://raw.githubusercontent.com/' + repo + '/' + ref + '/' + (folder ? folder + '/' : '') + 'SKILL.md');
  if (!response.ok) { failed.push(path + ': HTTP ' + response.status); continue; }
  const frontmatter = (await response.text()).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  const found = frontmatter.match(/^description:[ \t]*(.*)((?:\r?\n[ \t]+.*)*)/m);
  let description = found?.[1].trim() || '';
  if (/^[>|][-+]?\d?$/.test(description)) description = found[2].trim();
  description = description.replace(/^(['"])(.*)\1$/, '$2').replace(/\s+/g, ' ').trim();
  if (!description) { failed.push(path + ': no upstream description'); continue; }
  const file = join(root, path, 'SKILL.md');
  const before = readFileSync(file, 'utf8');
  const repoPattern = repo.replace('/', '\\/');
  const after = before
    .replace(/^description:[ \t]*.*((?:\r?\n[ \t]+.*)*)/m, () => 'description: ' + JSON.stringify(description))
    .replace(new RegExp('(github\\.com\\/' + repoPattern + '\\/(?:blob|tree)\\/)[^/\\s)]+', 'g'), '$1' + ref);
  if (after !== before) { writeFileSync(file, after); changed++; }
}
console.log('upstream-descriptions: updated ' + changed + ' pointer skills');
if (failed.length) {
  console.error(failed.join('\n'));
  process.exit(1);
}
