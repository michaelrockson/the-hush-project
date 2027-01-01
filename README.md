# Hush

**All of YouTube. None of the noise.**

Hush is a quieter way to use YouTube. You search for a topic and get the
videos that answer it, plus a few more on the same subject. There's no feed,
no Shorts and no autoplay. When a video is worth keeping, one click turns it
into a note, a report or a doc that you can copy or download. Hush never stores
it.

Hush is a portfolio project: a design and engineering demo, not a product for
real users. It runs on free API limits and sample data, and it is not affiliated
with YouTube or Google.

## Where things stand

Hush is early. The marketing site and the sign-in plumbing exist. The product
itself (search and notes) does not exist yet.

| Area                      | Status      | Notes                                                                                             |
| ------------------------- | ----------- | ------------------------------------------------------------------------------------------------- |
| Landing page (`/`)        | Built       | All sections, mobile menu, light and dark mode                                                    |
| Sign-in and sign-up pages | Built       | `/sign-in` and `/sign-up`, Google only in the UI                                                  |
| Auth backend              | Built       | better-auth with a Prisma adapter, mounted at `/api/auth/*`                                       |
| Database                  | Built       | Postgres through Prisma 7, with better-auth's `user`, `session`, `account`, `verification` tables |
| Secrets                   | Built       | Infisical syncs to Vercel; local dev loads them from Infisical at server start                    |
| Light and dark theme      | Built       | Follows a schedule (light 07:00 to 17:00) until the user overrides it                             |
| Search (`/search`)        | Not started | The landing page links to it already                                                              |
| Make notes (Gemini)       | Not started |                                                                                                   |
| History (`/history`)      | Not started |                                                                                                   |
| Legal and footer pages    | Not started | `/privacy`, `/terms`, `/cookies`, `/case-study`, `/feedback`, `/report-a-problem` are dead links  |
| Tests                     | Not started | There is no test runner yet                                                                       |
| Deployment                | Not started | Planned for Vercel                                                                                |

After signing in with Google you're sent back to `/`. No page needs a signed-in
user yet.

## Getting started

### Prerequisites

- Node.js (a current LTS version) and npm
- Access to the Hush project in Infisical. Ask Michael for a machine identity
  (client ID and secret).
- A Postgres database you can migrate. A free Neon or Supabase database works.
- A Google OAuth client (web application) with
  `http://localhost:3000/api/auth/callback/google` as a redirect URI, if you
  want to test sign-in.

### Install and run

1. Clone the repository and install dependencies. `npm install` also runs
   `prisma generate`, which writes the Prisma client to
   `prisma/generated/prisma` (gitignored).

   ```bash
   git clone https://github.com/michaelrockson/the-hush-project.git
   cd the-hush-project
   npm install
   ```

2. Create a `.env` in the project root with the Infisical credentials. There is
   no `.env.example` yet:

   ```bash
   ENVIRONMENT=dev
   INFISICAL_SITE_URL=
   INFISICAL_PROJECT_ID=
   INFISICAL_CLIENT_ID=
   INFISICAL_CLIENT_SECRET=
   ```

3. Start the dev server and open [http://localhost:3000](http://localhost:3000):

   ```bash
   npm run dev
   ```

### How secrets work

Every secret lives in Infisical. How it reaches the app depends on where the app
runs:

- **On Vercel**, Infisical's Vercel secret sync pushes secrets into Vercel's
  environment variables: `prod` to Production and `staging` to Preview. They're
  there at build time and at runtime, and the app never calls Infisical.
- **In local dev** (`npm run dev`), `.env` only holds the Infisical credentials.
  [instrumentation.ts](instrumentation.ts) calls `loadInfisicalSecrets()` from
  [lib/infisical/infisical.ts](lib/infisical/infisical.ts) at server start and
  loads the secrets into `process.env`. The environment comes from
  `ENVIRONMENT`, and defaults to `dev`. If the credentials are missing or wrong,
  the server fails at startup with an Infisical error.
- **`npm run build` and `npm run start` locally** don't load from Infisical.
  Export the secrets in your shell first.

To add or change a secret, edit it in Infisical. The sync updates Vercel, and
the new value takes effect on the next deploy.

The `dev` environment in Infisical should hold:

| Name                   | Used by                                              |
| ---------------------- | ---------------------------------------------------- |
| `DATABASE_URL`         | [lib/db/db.ts](lib/db/db.ts) and Prisma migrations   |
| `GOOGLE_CLIENT_ID`     | [lib/auth/auth.ts](lib/auth/auth.ts), Google sign-in |
| `GOOGLE_CLIENT_SECRET` | [lib/auth/auth.ts](lib/auth/auth.ts), Google sign-in |
| `BETTER_AUTH_SECRET`   | better-auth reads it to sign sessions                |
| `BETTER_AUTH_URL`      | better-auth reads it as the app's base URL           |

### Database

The schema is [prisma/schema.prisma](prisma/schema.prisma) and migrations are in
[prisma/migrations](prisma/migrations). The Prisma config file is named
`prisma7.config.ts`, not the default `prisma.config.ts`, so pass it explicitly.
It reads `DATABASE_URL` from the shell or `.env`, not from Infisical, so export
it first:

```bash
DATABASE_URL="postgres://..." npx prisma migrate dev --config prisma7.config.ts
```

On Vercel, the `vercel-build` script runs `prisma migrate deploy` before
`next build`, so every deploy applies pending migrations to that environment's
database. Production uses the `prod` database and previews use `staging`.
Commit each migration with the schema change that needs it.

## Project structure

```text
app/                  Routes. Each page.tsx composes blocks from features/ and a layout
  api/auth/[...all]/  better-auth's handler
features/<name>/      Building blocks for one feature: components, links, and an index.ts
  utils/components/   Small pieces shared inside that feature only
layouts/              Page shells (landing nav and footer, the auth split screen)
components/ui/        shadcn/ui components. Add with the shadcn CLI, don't hand-edit
components/           App-wide components that aren't shadcn (ColorThemeScheduler)
lib/
  auth/               better-auth server config and React client
  db/                 Prisma client over the pg adapter
  infisical/          Secret loading
  theme/              Light and dark theme schedule, saved override, no-flash script
  highlighter.tsx     Shiki code highlighting used by components/ui/code-block
prisma/               Schema, migrations, and the generated client
public/               Brand assets: icons, logos, illustrations, sign-up artwork
styles/tokens/        Design tokens (colors.css, tokens.json)
```

### Conventions

- **Features hold blocks, pages compose them.** Don't put whole screens in
  `features/`. A route's `page.tsx` assembles feature components inside a
  layout. See [app/sign-in/page.tsx](app/sign-in/page.tsx).
- **Use library components first.** Compose shadcn/ui, `lucide-react` and
  `react-icons` instead of hand-building UI or drawing SVGs.
- **All routes live in one place.** Use `landingLinks` from
  [features/landing/landing.links.ts](features/landing/landing.links.ts) (or
  `authLinks`, which re-exports the auth ones) instead of writing paths inline.
- **Comments explain architecture only.** No comments that restate what the code
  does.
- **Naming follows verb + object.** The verb is a promise: `find…` may return
  null, `get…` returns or throws, `fetch…` does I/O, `build…` constructs in
  memory. For example, `loadInfisicalSecrets` and `getActiveColorTheme`.
- **This Next.js version has breaking changes.** It's Next 16.5 with
  `cacheComponents` on. Check the guides in `node_modules/next/dist/docs/`
  before using an API from memory. [AGENTS.md](AGENTS.md) says the same for AI
  agents.

### Scripts

| Command                  | What it does                                       |
| ------------------------ | -------------------------------------------------- |
| `npm run dev`            | Dev server on port 3000                            |
| `npm run build`          | Production build                                   |
| `npm run vercel-build`   | Vercel's build: apply migrations, then build       |
| `npm run start`          | Serve the production build                         |
| `npm run lint`           | ESLint                                             |
| `npx tsc --noEmit`       | Type check                                         |
| `npx prettier --write .` | Format (Prettier is installed, there is no script) |

## Known gaps

Fix these, or at least know about them, before building on top:

- Google sign-in won't work on Vercel preview deploys. Each one gets a new URL,
  and Google only accepts redirect URIs registered in advance.
- [lib/auth/auth.ts](lib/auth/auth.ts) turns on email and password sign-in, but
  there's no UI for it. Decide whether to keep it.
- Prisma migrations can't read secrets from Infisical (see [Database](#database)).
- There's no `.env.example`.

## Planned architecture

This is what Hush is meant to become. None of the YouTube or Gemini parts exist yet.

```text
Browser ──► Hush (Next.js) ──┬──► YouTube Data API   search, views, likes, length
                             ├──► Database           users, history, counts
                             └──► Gemini API         only when someone clicks "Make note"
```

- **Search:** The server calls YouTube's `search.list`, then `videos.list` for
  views, likes and length. Length is used to leave out Shorts. "More on this
  topic" comes from a second topic search, because YouTube removed its
  related-videos lookup in 2023.
- **Make notes:** The server sends Gemini the public YouTube link and the chosen
  format (Note, Report or Doc). Gemini watches and listens to the video and
  writes the result in one call. The text streams to the browser and is never
  saved.
- **History:** Each video someone opens is saved to their own history, which
  they can clear.
- **Demo mode:** With `DEMO_MODE=true`, a few showcase searches saved as JSON
  stand in when a live call fails or the day's quota is used up. They carry a
  "Sample result" label.

API keys stay on the server. The browser only talks to Hush.

### Limits to design around

These were checked in December 2026, so check the current YouTube quota and
Gemini video docs:

- YouTube's `search.list` allows 100 calls a day by default. Each Hush search
  uses 2, so about 50 searches a day.
- Gemini's free tier allows 8 hours of YouTube video a day, and only reads
  public videos.
- Gemini can be slow on long videos, so notes must stream to stay inside
  Vercel's function time limits.
- Keep the "Not affiliated with YouTube or Google" line. Don't use YouTube's
  logo or play-button shapes, and don't modify the embedded player.

## Built with

- [Next.js 16](https://nextjs.org/) and React 19: pages and server
- [Tailwind CSS 4](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) on Base UI: styling and components
- [better-auth](https://www.better-auth.com/): Google sign-in and sessions
- [Prisma 7](https://www.prisma.io/) and [Postgres](https://www.postgresql.org/): data
- [Infisical](https://infisical.com/): secrets
- [Shiki](https://shiki.style/): code highlighting
- [Geist](https://vercel.com/font): typeface

## Contributing

Work on a `feature/<short-name>` branch and open a pull request into `main`.
Before you push, run `npm run lint`, `npx tsc --noEmit` and Prettier.

## Authors

- Michael Rockson Coffie - Design and development

> Not affiliated with YouTube or Google. YouTube is a trademark of Google LLC.
