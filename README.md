# Indie Release Manager

A release manager for independent musicians — track every song from master
to stores. Built for the **AWS Amplify Your Ideas** hackathon
(#commercial-potential) with the AWS Amplify skill (`aws-amplify`, Gen 3)
and deployed on Amplify Gen 3.

## What it does

- **Overview** — one card per song, with the pipeline
  Mastering → Cover → Lyrics → Submitted → Live, a one-click status
  advance, UPC / ISRC, Explicit / AI-assisted / Cover flags, and a
  store-restriction warning for covers.
- **Add / edit / delete releases** — title, artist, distributor, release
  date, UPC, ISRC, genre, language, Explicit, AI declaration, and cover
  details (original songwriter + artist, store / territory restrictions).
- **Timeline** — upcoming releases by date, with days-to-go.
- **Checklist** — auto-generated per release from its stage and flags
  (cover declaration, Explicit check, AI disclosure, UPC/ISRC), tickable,
  with progress bars.
- **Stats** — counts per status and the next release date.
- **Search / filter** — by text, status, and genre.
- **Seed data** — HY-'s real 12-song release plan (six submitted to
  RouteNote, three guofeng songs for Douyin + Qishui Music, three singles
  in preparation), with a one-click reset to the seed.
- Data is stored in the browser's `localStorage` — no login, no cloud sync
  (v1).

## Tech

React 19 + Vite 8, plain CSS (no UI library). Pure frontend, no backend.

## Run locally

```bash
npm install
npm run dev
```

## Build & deploy (Amplify Gen 3)

```bash
npm run build
aws amplifygen3 create --name indie-release-manager   # once; writes amplify.jsonc
aws amplifygen3 deploy                                # preview
aws amplifygen3 deploy -e production                  # production (after confirmation)
```

Live preview: https://preview-7ayn--indie-release-manager.amplify.app

## How the Amplify skill was used

The app was scaffolded and deployed following the `aws-amplify` skill
installed via the AWS Agent Toolkit (`aws agent-toolkit add-skill
--skill-name aws-amplify`, v3): `amplifygen3 create` detected the Vite
framework and wrote `amplify.jsonc`; `amplifygen3 deploy` built and
published the preview environment. See `amplify.jsonc` for the build
settings.
