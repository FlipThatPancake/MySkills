// Contents: generator execution, read-only output checks, and discovery-link reconciliation.

import { execFileSync } from 'node:child_process';
import { copyFileSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, symlinkSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanSkillFolders } from '../../../../tools/skill-folders.mjs';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const mode = process.argv[2];
if (!['sync', 'check', 'refresh'].includes(mode)) {
  console.error('Usage: node registration.mjs sync|check|refresh');
  process.exit(2);
}

const publicGenerators = ['tools/myskills-index.mjs', 'tools/skills-browser.mjs'];
const projectGenerator = 'skills/core-skills/ship/scripts/skill-index.mjs';

function generate(cwd, quiet = false) {
  for (const path of [...publicGenerators.map(file => join(cwd, file)), join(root, projectGenerator)]) {
    execFileSync(process.execPath, [path], {
      cwd,
      stdio: quiet ? ['ignore', 'ignore', 'inherit'] : 'inherit',
    });
  }
}

function checkOutputs() {
  const scratch = mkdtempSync(join(tmpdir(), 'myskills-registration-'));
  try {
    mkdirSync(join(scratch, 'tools'));
    for (const file of [
      ...publicGenerators,
      'tools/skill-folders.mjs',
      'tools/install-sets.json',
      'tools/index-summaries.json',
      'tools/catalog-skip.json',
      'skills-browser.html',
    ]) {
      copyFileSync(join(root, file), join(scratch, file));
    }

    symlinkSync(join(root, 'skills'), join(scratch, 'skills'));
    const projectIndex = '.agents/skills/index.md';
    mkdirSync(join(scratch, '.agents/skills'), { recursive: true });
    for (const name of readdirSync(join(root, '.agents/skills'))) {
      if (name === 'index.md') continue;
      symlinkSync(join(root, '.agents/skills', name), join(scratch, '.agents/skills', name));
    }
    generate(scratch, true);

    const stale = ['SKILL-INDEX.md', 'SKILL-CATALOG.md', 'skills-browser.html', projectIndex]
      .filter(file => !lstatSync(join(root, file), { throwIfNoEntry: false }) ||
        !readFileSync(join(root, file)).equals(readFileSync(join(scratch, file))));
    if (stale.length) throw new Error('Run sync to refresh:\n' + stale.join('\n'));
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

try {
  const sets = JSON.parse(readFileSync(join(root, 'tools/install-sets.json'), 'utf8'));
  const coreSet = sets['skills/core-skills/'];
  if (!Array.isArray(coreSet) || !coreSet.length) throw new Error('Missing core install set');
  const projectSkills = new Set([...coreSet, 'writing-skills']);
  const { packages } = scanSkillFolders(root);
  const source = new Map();
  for (const path of packages) {
    const name = basename(path);
    if (source.has(name)) throw new Error('Duplicate skill: ' + name);
    source.set(name, path);
  }
  for (const name of projectSkills) {
    if (!source.has(name)) throw new Error('Unknown MySkills discovery skill: ' + name);
    const file = join(root, source.get(name), 'SKILL.md');
    if (!lstatSync(file, { throwIfNoEntry: false })?.isFile()) {
      throw new Error('MySkills discovery skill needs a SKILL.md: ' + file);
    }
  }

  const changes = [];
  for (const host of ['.agents/skills', '.claude/skills']) {
    const dir = join(root, host);
    for (const folder of [join(dir, '..'), dir]) {
      const info = lstatSync(folder, { throwIfNoEntry: false });
      if (info && !info.isDirectory()) throw new Error('Expected a real directory: ' + folder);
    }
    const entries = lstatSync(dir, { throwIfNoEntry: false }) ?
      readdirSync(dir, { withFileTypes: true }) : [];
    for (const entry of entries) {
      if (host === '.agents/skills' && entry.name === 'index.md' && entry.isFile()) continue;
      const path = join(dir, entry.name);
      if (!entry.isSymbolicLink()) throw new Error('Review non-symlink entry: ' + path);
      const expected = projectSkills.has(entry.name) ? relative(dir, join(root, source.get(entry.name))) : null;
      if (readlinkSync(path) !== expected) changes.push({ path, expected, replace: true });
    }
    for (const name of projectSkills) {
      if (entries.some(entry => entry.name === name)) continue;
      changes.push({ path: join(dir, name), expected: relative(dir, join(root, source.get(name))) });
    }
  }

  if (mode !== 'sync' && changes.length) {
    const paths = changes.map(change => relative(root, change.path));
    throw new Error('Run sync to fix skill links:\n' + paths.join('\n'));
  }
  if (mode === 'sync') {
    for (const host of ['.agents/skills', '.claude/skills']) mkdirSync(join(root, host), { recursive: true });
    for (const { path, expected, replace } of changes) {
      if (replace) unlinkSync(path);
      if (expected) symlinkSync(expected, path);
    }
  }

  if (mode === 'check') checkOutputs();
  else generate(root);
} catch (error) {
  console.error('myskills-registration: ' + error.message);
  process.exitCode = 1;
}
