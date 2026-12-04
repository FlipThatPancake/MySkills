#!/usr/bin/env node
// Writes .agents/skills/index.md: one line per skill in skills/ and design/routers/ (name, description, SKILL.md path).
// CLAUDE.md imports it so sessions and threads that load no skills themselves still see them.
//   node scripts/skill-index.mjs
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRCS = ['skills', 'design/routers'], SHARED = '.agents/skills';

const field = (text, key) => {
  const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
  const v = (fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm')) || [])[1] || '';
  return v.replace(/^"(.*)"$/, (_, s) => s.replace(/\\"/g, '"')).replace(/^'(.*)'$/, '$1');
};

const found = SRCS.flatMap(src => readdirSync(join(ROOT, src))
  .filter(n => existsSync(join(ROOT, src, n, 'SKILL.md'))).map(n => ({ n, file: join(ROOT, src, n, 'SKILL.md') })))
  .sort((a, b) => (a.n < b.n ? -1 : 1));
const names = found.map(f => f.n);
const lines = found.map(({ n, file }) => {
  const text = readFileSync(file, 'utf8');
  return `- \`${n}\`: ${field(text, 'description')} \`${SHARED}/${n}/SKILL.md\``;
});
writeFileSync(join(ROOT, SHARED, 'index.md'),
  ['# Skills', '', '<!-- written by scripts/skill-index.mjs -->', ...lines, ''].join('\n'));
console.log(`skill-index: wrote ${SHARED}/index.md (${names.length} skills)`);
