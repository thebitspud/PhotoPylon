# 261228-foundation

Accepted for initial repository setup

All executable Node code, workspace configuration, and the lockfile live under `sources/`. This keeps development tooling scoped to one directory while documentation and repository governance remain at the repository root. Run pnpm from `sources/`. CI actions that resolve paths from the checkout root must include the `sources/` prefix.

One pnpm workspace and lockfile allow atomic changes across the React client, Fastify server, and their TypeBox contracts. Both applications consume contracts. Only the server consumes the database package. Neither package depends on an application. This keeps PostgreSQL dependencies out of browser code and allows API representations to evolve independently of storage.

The database package owns the future Kysely client, configuration, generated types, migrations, and seed scripts. PostgreSQL itself runs through `sources/deployment/compose.yml`. The development override publishes its port on loopback only.

Rsbuild handles browser compilation and proxies `/api` to port `3000` during development once entry points exist. TypeScript checks run independently. Shared TypeScript, ESLint, and Prettier configuration lives at the workspace root. Rsbuild configuration lives in `apps/web` and Playwright configuration in `tooling/tests`, both relative to `sources/`. ESLint and the architecture tests share the dependency graph in `sources/tooling/workspaces.mjs`. ESLint checks literal imports and re-exports against the graph and rejects paths outside the importing workspace. The tests verify workspace membership and manifest relationships.
