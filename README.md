# Marketing Sites Monorepo

A monorepo housing the marketing and SaaS landing pages for multiple software projects. Each site is a fully self-contained Next.js app — no shared packages, no cross-app imports. Anything a site needs (components, config, utils) lives inside that site's own folder. Consistency across sites comes from following the same internal structure, not from a shared dependency.

## Structure

```
.
├── apps/
│   ├── project-one/
│   │   ├── app/                 # Next.js App Router pages
│   │   ├── modules/              # Scoped, self-contained feature folders (hero, pricing, nav, footer, etc.)
│   │   ├── config/                # This app's own eslint/tailwind/ts config
│   │   ├── public/
│   │   └── package.json
│   ├── project-two/
│   │   └── ...same shape...
│   └── project-three/
│       └── ...same shape...
├── package.json                  # Root workspace manifest only (no shared runtime code)
├── turbo.json                    # (or nx.json / pnpm-workspace.yaml) — orchestration only
└── README.md
```

Each app under `apps/` is built, versioned, and deployed independently. There is no `packages/` directory and no shared runtime code — a change inside one app can never ripple into another. The root only orchestrates (install, build, dev scripts across apps); it holds no code of its own.

### Inside each app: modular, scoped folders

Rather than pulling shared UI/config from elsewhere, each app organizes its own code into small, self-contained modules under `modules/` — one folder per section or concern (e.g. `modules/hero/`, `modules/pricing/`, `modules/nav/`), each owning its own component, styles, and types. Nothing is imported across module boundaries except through each module's own public entry point (`index.ts`).

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Monorepo tooling:** Turborepo (or Nx / pnpm workspaces — pick one)
- **Package manager:** pnpm
- **Deployment:** Vercel (one project per app)

## Getting Started

```bash
# Install dependencies for all apps and packages
pnpm install

# Run a specific site locally
pnpm --filter project-one dev

# Run all sites in parallel
pnpm dev
```

Each app runs on its own port during local development; check each app's `package.json` for its assigned dev script/port.

## Adding a New Marketing Site

1. Scaffold a new, standalone Next.js app inside `apps/<project-name>` — do not derive it from a shared template package; copy only what you need and make it local to the app.
2. Set up its own `config/` (ESLint, TypeScript, Tailwind) inside the app. Don't reference config from another app or a shared location.
3. Build out its `modules/` folder with scoped, self-contained sections (hero, pricing, footer, etc.), each owning its own component and styles.
4. Register the new app in the root workspace manifest so orchestration scripts (`pnpm dev`, `pnpm build`) pick it up — this is orchestration only, not shared code.
5. Add its build/deploy target on Vercel (or your host of choice), pointing the root directory to `apps/<project-name>`.

## Conventions

- No shared packages, no cross-app imports. Each app under `apps/<project-name>` owns everything it needs: components, config, utils, copy.
- Inside an app, organize by scoped modules (`modules/<section>/`) rather than one flat `components/` folder — each module is a self-contained unit with its own files, not spread across the app.
- Environment variables are scoped per app (`apps/<project-name>/.env.local`). No repo-wide `.env` shared across sites.
- Each app deploys, versions, and can be deleted independently — changing or removing one site never affects another.

## Deployment

Each app in `apps/` is deployed as its own project on the hosting platform, with its root directory set to `apps/<project-name>`. Since there's no shared package layer, a deploy is triggered only by changes inside that specific app's folder — never by changes elsewhere in the repo.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Run all apps in development mode |
| `pnpm build` | Build all apps |
| `pnpm lint` | Lint all apps and packages |
| `pnpm --filter <name> dev` | Run a single app |
| `pnpm --filter <name> build` | Build a single app |
