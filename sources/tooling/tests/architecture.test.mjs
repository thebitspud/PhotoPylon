/** @file Repository-level architecture checks that enforce structural expectations */

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const graph = {
  'apps/server': ['contracts', 'database'],
  'apps/web': ['contracts'],
  'packages/contracts': [],
  'packages/database': [],
};

for (const [path, dependencies] of Object.entries(graph)) {
  test(path + ' declares the expected internal dependencies', () => {
    const manifest = JSON.parse(readFileSync(path + '/package.json', 'utf8'));
    assert.equal(manifest.name, '@photopylon/' + path.split('/')[1]);
    assert.equal(manifest.private, true);
    const internal = Object.entries(manifest.dependencies).filter(([name]) =>
      name.startsWith('@photopylon/'),
    );
    assert.deepEqual(
      Object.fromEntries(internal),
      Object.fromEntries(dependencies.map((name) => ['@photopylon/' + name, 'workspace:*'])),
    );
  });
}

test('Node engine and type declarations follow the pinned runtime major', () => {
  const major = readFileSync('.node-version', 'utf8').trim().split('.')[0];
  const root = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.equal(root.engines.node, major + '.x');
  for (const path of ['apps/server', 'packages/database']) {
    const manifest = JSON.parse(readFileSync(path + '/package.json', 'utf8'));
    assert.ok(manifest.devDependencies['@types/node'].startsWith('^' + major + '.'));
  }
});
