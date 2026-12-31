/** @file Repository-level architecture checks that enforce structural expectations */

import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import test from 'node:test'

import { ESLint } from 'eslint'
import { graph } from '../workspaces.mjs'

test('every workspace is listed in the dependency graph', () => {
  const paths = globSync(['apps/*/package.json', 'packages/*/package.json']).map(file =>
    file.split(/[\\/]/).slice(0, 2).join('/'),
  )
  assert.deepEqual(paths.sort(), Object.keys(graph).sort())
})
for (const [path, dependencies] of Object.entries(graph)) {
  test(path + ' declares the expected internal dependencies', () => {
    const manifest = JSON.parse(readFileSync(path + '/package.json', 'utf8'))
    assert.equal(manifest.name, '@photopylon/' + path.split('/')[1])
    assert.equal(manifest.private, true)
    assert.equal(manifest.type, 'module')
    for (const section of ['devDependencies', 'optionalDependencies', 'peerDependencies']) {
      for (const name of Object.keys(manifest[section] ?? {})) {
        assert.ok(
          !name.startsWith('@photopylon/'),
          path + ': unexpected ' + section + ' entry ' + name,
        )
      }
    }
    const internal = Object.entries(manifest.dependencies).filter(([name]) =>
      name.startsWith('@photopylon/'),
    )
    assert.deepEqual(
      Object.fromEntries(internal),
      Object.fromEntries(dependencies.map(name => ['@photopylon/' + name, 'workspace:*'])),
    )
  })
}

test('Node engine and type declarations follow the pinned runtime major', () => {
  const major = readFileSync('.node-version', 'utf8').trim().split('.')[0]
  const root = JSON.parse(readFileSync('package.json', 'utf8'))
  assert.equal(root.engines.node, major + '.x')
  for (const path of ['apps/server', 'packages/database']) {
    const manifest = JSON.parse(readFileSync(path + '/package.json', 'utf8'))
    assert.ok(manifest.devDependencies['@types/node'].startsWith('^' + major + '.'))
  }
})

test('ESLint enforces workspace boundaries', async () => {
  const eslint = new ESLint()
  /** @type {[string, string, boolean][]} */
  const cases = [
    ['apps/server', "import '@photopylon/database'", false],
    ['apps/web', "export type { Photo } from '@photopylon/contracts'", false],
    ['apps/web', "import '../components/button'", false],
    ['apps/web', "import '@photopylon/database'", true],
    ['apps/server', "export * from '@photopylon/web'", true],
    ['packages/contracts', "export { db } from '@photopylon/database'", true],
    ['packages/database', "import('@photopylon/contracts')", true],
    ['apps/web', "import '@photopylon/contracts/src/private'", true],
    ['apps/web', "import '../../../../packages/contracts/src/private'", true],
    ['apps/web', "export type Db = import('@photopylon/database').Db", true],
  ]
  for (const [workspace, code, forbidden] of cases) {
    const [result] = await eslint.lintText(code, {
      filePath: workspace + '/src/features/example.ts',
    })
    assert.deepEqual(
      result?.messages.map(message => message.ruleId),
      forbidden ? ['local/workspace-imports'] : [],
      code,
    )
  }
})
