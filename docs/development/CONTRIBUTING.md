# Contributing

To contribute, start a short-lived branch from main. Keep your pull request focused on one change and use a descriptive Conventional Commit title. Pull request templates and conventions are still under construction.

## Local setup

Use the Node version in [`.node-version`](../../sources/.node-version) and the pnpm version pinned in [`package.json`](../../sources/package.json). From the repository root, run

```sh
cd sources
pnpm install --frozen-lockfile
pnpm check
```

The remaining commands and workspace paths assume you are in `sources/`.

For local PostgreSQL, install Docker with Compose and copy `packages/database/.env.example` to `.env` if you do not already have one. Use the example password only for local development. Run `pnpm db:up` to start PostgreSQL on `127.0.0.1:5432` and `pnpm db:down` to stop it. The named volume retains your data.

## Making changes

Organize future domain work under `apps/server/src/modules` and `apps/web/src/features` by feature. Keep helpers local until reused. Use PascalCase for React components and camelCase for functions. Use synthetic test data where relevant.

Run `pnpm format` and `pnpm check`. For UI changes, verify the page in a browser and include screenshots. Explain the behavior, the tests performed, and any configuration changes in your pull request. Review generated code with the same care as handwritten code.

Place Vitest tests in the owning workspace's tests directory and Playwright specs in `tooling/tests/e2e`. The commands `pnpm test:unit` and `pnpm test:e2e` are reserved for those suites and will report no tests until specs exist. Add each suite to CI when its first tests land. `pnpm check` includes `pnpm test:architecture`, which checks workspace membership, dependency declarations, import boundaries, and Node version alignment. Run `pnpm typecheck` to check shared tooling and all workspaces.

Document changes to package boundaries in [the decision log](../decisions/) and update `tooling/workspaces.mjs` and its tests in `tooling/tests/architecture.test.mjs` alongside the manifests. Declare internal dependencies in `dependencies` using `workspace:*`. Import them by their public package names.

## Dependency updates

Choose stable, mutually compatible releases. Prefer the newest Node LTS and stable PostgreSQL major for fresh deployments. Pin Node in `.node-version` and pnpm in `package.json`. Keep the Node engine range, Node types, and CI configuration in sync.

Review major upgrades separately from feature changes. Regenerate `pnpm-lock.yaml` with the pinned pnpm, verify a frozen install, and run `pnpm check`. Test database upgrades with a separate volume and document migration steps.

TypeScript stays at `6.0.3` because typescript-eslint `8.79.0` declares support below `6.1`. Revisit the compiler pin when that peer range changes.
