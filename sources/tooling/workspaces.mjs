import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'

export const graph = {
  'apps/server': ['contracts', 'database'],
  'apps/web': ['contracts'],
  'packages/contracts': [],
  'packages/database': [],
}

/** @type {import('eslint').Rule.RuleModule} */
export const workspaceImports = {
  meta: { type: 'problem', schema: [] },
  create(context) {
    const file = context.physicalFilename
    const workspace = Object.entries(graph).find(([path]) =>
      file.startsWith(resolve(import.meta.dirname, '..', path) + sep),
    )
    if (!workspace) return {}
    const [path, dependencies] = workspace
    const root = resolve(import.meta.dirname, '..', path)
    const allowed = dependencies.map(name => '@photopylon/' + name)

    /** @param {import('eslint').Rule.Node} node */
    function check(node) {
      if (node.type !== 'Literal' || typeof node.value !== 'string') return
      const specifier = node.value
      if (specifier.startsWith('@photopylon/')) {
        if (allowed.includes(specifier)) return
      } else {
        if (!specifier.startsWith('.') && !isAbsolute(specifier)) return
        const target = relative(root, resolve(dirname(file), specifier))
        if (target !== '..' && !target.startsWith('..' + sep) && !isAbsolute(target)) return
      }
      context.report({
        node,
        message: 'Import "{{specifier}}" is outside the allowed dependencies for {{path}}.',
        data: { specifier, path },
      })
    }

    return {
      'ImportDeclaration > Literal, ExportAllDeclaration > Literal, ExportNamedDeclaration > Literal, ImportExpression > Literal, TSImportType > TSLiteralType > Literal, TSImportType > Literal, TSExternalModuleReference > Literal, CallExpression[callee.name="require"] > Literal':
        check,
    }
  },
}
