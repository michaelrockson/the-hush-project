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

**Designs:** [Hush designs canvas](#). It covers the brand, landing page,
sign-up, app, admin and a clickable prototype, in light and dark mode.

## Getting Started

These instructions will get you a copy of the project up and running on your
local machine for development and testing purposes. See [Deployment](#deployment)
for notes on how to deploy the project on a live system.

### How it works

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

API keys stay on the server. The browser only talks to Hush.

### Prerequisites

What you need before you install:

- Node.js (a current LTS version) and npm
- A Google Cloud project with:
  - YouTube Data API v3 enabled, and an API key for it
  - An OAuth client ID (web application) for Google sign-in, with
    `http://localhost:3000/api/auth/callback/google` as a redirect URI
- A Gemini API key from Google AI Studio
- A Postgres database. A free Neon or Supabase database works.

Verify your Node.js and npm installations:

```bash
node --version
npm --version
```

### Installing

A step-by-step series that gets a development environment running.

1. Clone the repository and install dependencies:

   ```bash
   git clone <your-repo-url> hush
   cd hush
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in these values in `.env.local`:

   | Name | What it's for |
   | --- | --- |
   | `YOUTUBE_API_KEY` | Search and video details |
   | `GEMINI_API_KEY` | Making notes, reports and docs |
   | `AUTH_SECRET` | Signs sign-in sessions. Generate one with `npx auth secret`. |
   | `AUTH_GOOGLE_ID` | Google OAuth client ID |
   | `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
   | `DATABASE_URL` | Postgres connection string, used for users and history |
   | `DEMO_MODE` | Set to `true` to use saved results when a live call fails |

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000), sign in with Google and
   search for something. For example:

   ```text
   attention in transformers
   ```

You should see best matches and "More on this topic". Open a video, pick Note,
Report or Doc, and click once to make a note.

## Running the tests

Tests live in `tests/`, alongside the server modules they cover:

```bash
npm test
```

### Break down into end to end tests

The service tests check each module's logic, for example:

- That search leaves out Shorts
- That "Make note" is only offered for public videos
- That notes are never written to the database

The repository tests check reads and writes to the database:

- `tests/modules/search/search.service.test.ts`
- `tests/modules/notes/notes.service.test.ts`
- `tests/modules/history/history.repository.test.ts`

### And coding style tests

Linting checks the code against the project's ESLint and TypeScript rules:

```bash
npm run lint
```

## Deployment

Hush is built to run on Vercel. Notes for deploying it on a live system:

- **Environment variables:** Add every variable from `.env.local` in your Vercel
  project settings. Never commit `.env.local`.
- **Google sign-in:** Add your live URL's callback,
  `https://<your-domain>/api/auth/callback/google`, to the OAuth client's
  redirect URIs.
- **Turn on demo mode:** Free API limits run out. With `DEMO_MODE=true`, a few
  showcase searches saved as JSON in the repo stand in when a live call fails
  or the day's limit is used up. They're shown with a "Sample result" label.
- **Stream notes:** Gemini can take a while on long videos. Streaming avoids
  serverless time limits. Check the function duration limit on your Vercel plan.
- **Know the limits:** These were checked in December 2026, so check the current
  YouTube quota and Gemini video docs:
  - YouTube's `search.list` allows 100 calls a day by default. Each Hush search
    uses 2, so about 50 searches a day.
  - Gemini's free tier allows 8 hours of YouTube video a day.
  - Gemini only reads public videos.
- **Keep it legal:** Keep the "Not affiliated with YouTube or Google" line.
  Don't use YouTube's logo or play-button shapes, and don't modify the embedded
  player.

## Built With

- [Next.js](https://nextjs.org/) - The web framework, for both the pages and the server
- [shadcn/ui](https://ui.shadcn.com/) - UI components, with Tailwind CSS
- [Geist](https://vercel.com/font) - The typeface
- [Auth.js](https://authjs.dev/) - Sign in with Google
- [YouTube Data API v3](https://developers.google.com/youtube/v3) - Search and video details
- [Gemini API](https://ai.google.dev/) - Turns videos into notes, reports and docs
- [Postgres](https://www.postgresql.org/) - Users and history
- [Vercel](https://vercel.com/) - Hosting

## Contributing

Hush is a personal portfolio project, so it isn't looking for contributions.
Issues and suggestions are welcome. If that changes, see `CONTRIBUTING.md` for
the code of conduct and the process for submitting pull requests.

## Versioning

We use Semantic Versioning for versioning. For the versions available, see the
[tags on this repository](<your-repo-url>/tags).

## Authors

- Michael Rockson Coffie - Design and development

See also the list of [contributors](<your-repo-url>/contributors) who
participated in this project.

## License

This project is licensed under the [LICENSE NAME](LICENSE.md) - see
[LICENSE.md](LICENSE.md) for details.

## Acknowledgments

- README template by Billie Thompson (PurpleBooth)
- UI components from shadcn/ui, and the Geist typeface from Vercel
- Inspiration: everyone who opened YouTube for one video and looked up hours later
- Hush is free. If it saves you an evening, buy me a coffee

> Not affiliated with YouTube or Google. YouTube is a trademark of Google LLC.
