# 261228-foundation

Accepted for initial repository setup.

One pnpm workspace and lockfile allow atomic changes across the React client, Fastify server and their TypeBox contracts. Both applications consume contracts. Only the server consumes the database package. Neither package depends on an application. This keeps PostgreSQL dependencies out of browser code and allows API representations to evolve independently of storage.

The database package owns the future Kysely client, configuration, generated types, migrations and seed scripts. PostgreSQL itself runs through `deployment/compose.yml`. The development override publishes its port on loopback only.

Rsbuild handles browser compilation and proxies `/api` to port `3000` during development once entry points exist. TypeScript checks run independently. Tool configuration lives under tooling/configs with root discovery entry points for editors. The repository tests verify manifest relationships. They cannot detect relative imports across package boundaries.
