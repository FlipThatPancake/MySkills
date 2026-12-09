import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function scanSkillFolders(root) {
  const categories = [];
  const packages = [];
  function scan(path) {
    if (existsSync(join(root, path, 'SKILL.md')) || existsSync(join(root, path, 'install.md'))) {
      packages.push(path);
      return;
    }
    categories.push(path);
    for (const child of readdirSync(join(root, path), { withFileTypes: true })) {
      if (child.isDirectory() && !child.name.startsWith('.') && child.name !== 'vendor') {
        scan(join(path, child.name));
      }
    }
  }
  scan('skills');
  return { categories, packages };
}
