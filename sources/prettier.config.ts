import { type Config } from 'prettier'

const config: Config = {
  semi: false,
  singleQuote: true,
  jsxSingleQuote: false, // Use HTML double quote standard
  arrowParens: 'avoid',
  trailingComma: 'all', // Cleaner git diffs
  proseWrap: 'preserve', // Don't touch Markdown semantics
}

export default config
