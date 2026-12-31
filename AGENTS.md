# Repository Modification Guidelines

## Structure

PhotoPylon is a TypeScript monorepo which uses pnpm workspaces to implement a modular monolith architecture

This repository (`PhotoPylon/`) is structured as follows:

- `AGENTS.md` - You are here
- `.github/` - CI/CD and repository governance
- `sources/` - All code and scripts, development starts here
  - `apps/` - Executable application workspaces
    - `server/` - Fastify backend
    - `web/` - React frontend powered by Rsbuild
  - `packages/` - Independently managed internal dependencies
    - `contracts/` - Shared API schemas and typings
    - `database/` - PostgreSQL interface, migrations, and seeds
  - `tooling/` - Development tooling and E2E tests
  - `deployment/` - Containers and operational infrastructure
- `docs/` - Architectural decisions, development guides, and feature specifications

## Development principles

- Give the simplest logically correct implementation at every step
- Avoid excessive use of inline comments
- Refactor repetitive snippets into reusable functions
- Follow existing conventions before introducing new patterns
- Long functions that perform multiple tasks should be separated into parts containing distinct responsibilities
- Keep changes contained to the tightest possible scope
- Avoid unrelated refactoring and other slop activities

## Project-wide conventions

- Always use strict TypeScript and ESM
- Use named exports except where tooling requires a default configuration export
- Do not use the `Array` or `Object` constructors
- Import other workspaces through their public package names
- Keep persistence types out of contracts
- All applications must remain independent of each other's sources
- Update the lockfile with pnpm when dependencies change
- Verify peer compatibility before upgrades and document intentional version holds

## Web client conventions

- Use functional React components
- Avoid unnecessary calls to useEffect when possible
- Do not use `useMemo` or `useCallback`
- Use TanStack Query for server state
- Prefer local component state over global state where practical
- Keep feature-specific components, hooks, and state within their feature
- Reuse existing UI components before creating new ones

## Server conventions

- Routes handle HTTP concerns, validation and authorization
- Services implement business logic
- Repositories handle database access
- Validate external input using runtime schemas
- Do not expose database entities directly via public API
- Represent schema changes through database migrations
- Use relative /api URLs in the browser
- Keep Fastify construction separate from network binding for injection tests

## Database conventions

- All schema changes must be represented by committed migrations
- Previously released migrations must not be modified
- Foreign keys, uniqueness, and integrity constraints should be enforced by PostgreSQL
- Database types should be generated where practical
- Development seed data must be synthetic and reproducible
- SQL queries should live in the relevant feature repository rather than in route handlers

## Dependency management

- Prefer the latest stable, mutually compatible releases when introducing dependencies
- Prefer the latest active LTS release for Node.js
- Prefer the latest stable PostgreSQL major release for new deployments
- Avoid prerelease dependencies unless explicitly justified
- Pin runtime and package manager versions to ensure reproducible development environments
- Commit the lockfile and use frozen installations in CI
- Document intentional version restrictions and their rationale
- Review major dependency upgrades independently of feature development

## Testing and verification

Before completing a change, run the relevant:

- Lint checks
- Formatting checks
- Type checks
- Unit and integration tests

Add or update tests when modifying application behaviour

## Security

- Never commit secrets or credentials
- Never log sensitive user information
- Enforce authorization checks on the backend
- Treat uploaded files and metadata as untrusted input
- Do not perform destructive database or filesystem operations without explicit authorization

## Prose guidelines

- Writing should always be concise and human-readable
- Avoid unnecessary use of jargon
- Always use the Oxford comma where relevant
- Keep emoji use to a minimum
- Prefer brackets, colons, and commas over em dashes
- Periods as punctuation should only be used inside multi-sentence descriptions

## Documentation

Update relevant documentation when changing public APIs, architectural conventions, configuration requirements, or expected feature behaviour

Record significant architectural decisions in `docs/decisions/`
