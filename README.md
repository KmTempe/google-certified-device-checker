# Google Certified Device Checker (Next.js)

This project has been migrated to a unified Next.js application.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API

The API is available at `/api/check`.

Example: `/api/check?device=Pixel`

## Legacy Code

The previous Python/Static implementation is archived in the `legacy/` directory.

## Beta dependency compatibility

The active Next.js application's dependencies were updated to their npm `latest`
releases on 2026-09-07. Archived dependencies under `legacy/` are unchanged.

TypeScript 7.0.2 runs the explicit type check through `tsc`. Next.js and ESLint
also need the TypeScript 6 compiler API, so the project uses Microsoft's
[side-by-side aliases](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0):
`@typescript/native` supplies TypeScript 7 and `typescript` supplies the
`@typescript/typescript6` compatibility package. The build runs both the explicit
TypeScript 7 check and Next.js's own check; neither is disabled.

ESLint 10 uses the official `@eslint/compat` adapter for Next.js's bundled plugins.
Some of those plugins still declare ESLint 9 peer ranges, so npm can print peer
warnings even though linting passes. No rules are disabled for the migration.

Validation commands (tested with Node.js 24.18.0 and npm 11.16.0):

```bash
npm ci
npm run lint
npm run build
npm audit
```

For HTTP smoke tests, start the production server in one terminal:

```bash
npm run start -- --hostname 127.0.0.1 --port 3107
```

Then run `npm run test:smoke` in another terminal. Set `SMOKE_BASE_URL` to test a
different local port. These tests cover page rendering, query validation,
case-insensitive search, and empty results. Browser checks additionally covered
search results, pagination, cached results, refresh, and dark-mode switching.
