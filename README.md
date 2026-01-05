# React + TypeScript Enterprise Template

A production-ready React app template with TypeScript, Vite, Redux Toolkit, Router, Axios, Zod, Vitest, ESLint, Prettier, Husky, Commitlint, CI, and Docker.

## Quick Start

```bash
npm install
npm start      # starts Vite dev server at http://localhost:5173
# (alternative) npm run dev does the same
```

## Scripts

- `npm start` – Run locally with HMR (same as `npm run dev`)
- `npm run build` – Production build
- `npm run preview` – Serve production build locally
- `npm run test` – Run tests with coverage
- `npm run lint` – Lint code
- `npm run format` – Format code
- `npm run typecheck` – TypeScript type check
- `npm run prepare` – Install Husky hooks

## Environment Variables

Configure in `.env` or `.env.local`:

```
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=React Enterprise Template
```

Validates with Zod in `src/config/env.ts`.

## Project Structure

```
src/
  config/
  features/
  lib/
  pages/
  routes/
  store/
  assets/
  components/
```

## Quality Gates

- ESLint + Prettier
- Husky + Lint-staged
- Conventional commits via Commitlint
- Vitest + RTL with jsdom

## CI

GitHub Actions runs lint, typecheck, tests, and build on every push, using npm.

## Docker

```bash
docker compose up --build
# Visit http://localhost:8080
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md).