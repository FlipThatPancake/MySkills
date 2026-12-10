import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readlinkSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../../../../', import.meta.url));
const script = 'skills/skill-management/register-myskills-skill/scripts/registration.mjs';
const shipCheck = 'skills/skill-management/register-myskills-skill/ship-checks/registration.sh';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'myskills-registration-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const write = (file, content) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), content);
  };
  for (const file of [
    script, shipCheck, 'tools/myskills-index.mjs', 'tools/skills-browser.mjs', 'tools/skill-folders.mjs',
    'skills/core-skills/ship/scripts/skill-index.mjs',
  ]) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    copyFileSync(join(repo, file), join(root, file));
  }
  write('tools/install-sets.json', '{"skills/core-skills/":["ship"]}');
  write('tools/index-summaries.json', '{}');
  write('tools/catalog-skip.json', '[]');
  write('skills-browser.html', '<!-- skills-tree:start --><!-- skills-tree:end -->');
  write('skills/core-skills/ship/SKILL.md', '---\nname: ship\ndescription: Ship changes.\n---\n');
  write('skills/skill-management/writing-skills/SKILL.md', '---\nname: writing-skills\ndescription: Write skills.\n---\n');
  write('skills/design/ui/contour-cutout/SKILL.md', '---\nname: contour-cutout\ndescription: Cut a contour.\n---\n');
  return {
    root,
    run: mode => spawnSync(process.execPath, [script, mode], { cwd: root, encoding: 'utf8' }),
    read: file => readFileSync(join(root, file), 'utf8'),
  };
}

test('sync loads the core set and writing-skills while preserving individual installs', t => {
  const { root, run, read } = fixture(t);
  for (const host of ['.agents/skills', '.claude/skills']) {
    mkdirSync(join(root, host), { recursive: true });
    symlinkSync('../../skills/design/ui/contour-cutout', join(root, host, 'contour-cutout'));
  }
  assert.match(run('check').stderr, /contour-cutout/);
  const result = run('sync');
  assert.equal(result.status, 0, result.stderr);
  for (const host of ['.agents/skills', '.claude/skills']) {
    assert.equal(existsSync(join(root, host, 'contour-cutout')), false);
    assert.equal(readlinkSync(join(root, host, 'ship')), '../../skills/core-skills/ship');
    assert.equal(readlinkSync(join(root, host, 'writing-skills')), '../../skills/skill-management/writing-skills');
  }
  assert.doesNotMatch(read('.agents/skills/index.md'), /contour-cutout/);
  for (const file of ['SKILL-CATALOG.md', 'SKILL-INDEX.md', 'skills-browser.html']) {
    assert.match(read(file), /contour-cutout/);
  }
  const registry = read('SKILL-INDEX.md').split('<!-- MySkills install registry.')[1];
  assert.doesNotMatch(registry.split('## skills/core-skills/\n')[1].split('\n\n')[0], /writing-skills/);
  assert.match(registry, /- writing-skills skills\/skill-management\/writing-skills/);
  assert.match(read('SKILL-CATALOG.md'), /\*\*writing-skills\*\*/);
  const check = run('check');
  assert.equal(check.status, 0, check.stderr);
  unlinkSync(join(root, '.claude/skills/writing-skills'));
  assert.match(run('check').stderr, /\.claude\/skills\/writing-skills/);
  unlinkSync(join(root, '.agents/skills/writing-skills'));
  const missingPair = run('check');
  assert.match(missingPair.stderr, /\.agents\/skills\/writing-skills/);
  assert.match(missingPair.stderr, /\.claude\/skills\/writing-skills/);
});

test('check leaves stale output untouched and ship refreshes it with valid links', t => {
  const { root, run, read } = fixture(t);
  const sync = run('sync');
  assert.equal(sync.status, 0, sync.stderr);
  writeFileSync(join(root, 'SKILL-INDEX.md'), 'stale\n');
  const check = run('check');
  assert.equal(check.status, 1);
  assert.match(check.stderr, /SKILL-INDEX\.md/);
  assert.equal(read('SKILL-INDEX.md'), 'stale\n');
  const refreshed = spawnSync('bash', [shipCheck], { cwd: root, encoding: 'utf8' });
  assert.equal(refreshed.status, 0, refreshed.stderr);
  assert.match(read('SKILL-INDEX.md'), /contour-cutout/);
});

test('sync leaves regular files in discovery directories untouched', t => {
  const { root, run, read } = fixture(t);
  mkdirSync(join(root, '.agents/skills'), { recursive: true });
  writeFileSync(join(root, '.agents/skills/local-file'), 'keep');
  const result = run('sync');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Review non-symlink entry/);
  assert.equal(read('.agents/skills/local-file'), 'keep');
});
