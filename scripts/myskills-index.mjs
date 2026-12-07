#!/usr/bin/env node
// Writes INDEX.md: one short line per skill a project can add from this repo (name and folder only, so reading it costs few tokens).
// add-skill reads it, so a new skill or on-demand source needs no other edit.
//   skills/<name>   a skill: copy the folder
//   design/<name>   a design skill: copy the folder, or, when its SKILL.md header has `source:`, follow the install steps in it
//   blender/<name>  a Blender skill: copy the folder
//   threejs/<name>  a three.js skill: copy the folder; threejs/<name>/install.md (no SKILL.md) holds the install command
//   design/<name>/install.md, audio/<name>/install.md   no SKILL.md: a skill installed from its source; the line in install.md goes into the index as the command
//   node scripts/myskills-index.mjs
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const folders = dir => existsSync(join(ROOT, dir))
  ? readdirSync(join(ROOT, dir)).filter(n => existsSync(join(ROOT, dir, n, 'SKILL.md'))).sort() : [];
const header = (text, key) => {
  const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
  const v = (fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm')) || [])[1] || '';
  return v.replace(/^"(.*)"$/, (_, s) => s.replace(/\\"/g, '"')).replace(/^'(.*)'$/, '$1');
};
const commands = dir => existsSync(join(ROOT, dir)) ? readdirSync(join(ROOT, dir)).filter(n => existsSync(join(ROOT, dir, n, 'install.md'))).sort() : [];
const line = (name, path, extra = '') => `- ${name} ${path}${extra}`;

const designs = folders('design');
const sources = new Map(designs.map(n => [n, header(read(join('design', n, 'SKILL.md')), 'source')]).filter(([, v]) => v));

const out = ['# MySkills index', '', '<!-- written by scripts/myskills-index.mjs -->',
  'Format: name folder.', '',
  '## Skills: copy the folder',
  ...folders('skills').map(n => line(n, join('skills', n))), '',
  '## Blender skills: copy the folder',
  ...folders('blender').map(n => line(n, join('blender', n))), '',
  '## Three.js skills: copy the folder',
  ...folders('threejs').map(n => line(n, join('threejs', n))), '',
  '## Three.js skills installed from their source: run the command',
  ...commands('threejs').map(n => line(n, read(join('threejs', n, 'install.md')).trim())), '',
  '## Audio skills installed from their source: run the command',
  ...commands('audio').map(n => line(n, read(join('audio', n, 'install.md')).trim())), '',
  '## Design skills: copy the folder',
  ...designs.filter(n => !sources.has(n)).map(n => line(n, join('design', n))), '',
  '## Design skills installed from their source: run the command',
  ...commands('design').map(n => line(n, read(join('design', n, 'install.md')).trim())), '',
  '## Design skills from another source (in brackets): do not copy; the folder holds the install steps',
  ...designs.filter(n => sources.has(n)).map(n => line(n, join('design', n), ` (${sources.get(n)})`)), ''];
writeFileSync(join(ROOT, 'INDEX.md'), out.join('\n'));
console.log(`myskills-index: wrote INDEX.md (${folders('skills').length} skills, ${folders('blender').length} Blender skills, ${designs.length + commands('design').length} design skills, ${commands('audio').length} audio skills, ${folders('threejs').length + commands('threejs').length} three.js skills)`);
