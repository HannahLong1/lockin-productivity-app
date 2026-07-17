# LockIn

A personal productivity app: a to-do list that can sync assignments from Canvas LMS, a Pomodoro timer, and a gamified currency/shop system where completing tasks and pomodoro sessions earns points you can spend on cosmetic themes and avatar accents.

## Features

- **Tasks** — manual to-do items, plus optional two-way sync of assignments from Canvas LMS (locked/read-only locally, since Canvas is the source of truth).
- **Pomodoro timer** — configurable work/break durations. When a session ends, a chime plays and the timer pauses until you press Start for the next phase (no silent auto-advancing).
- **Currency & shop** — completing tasks and pomodoro sessions earns points, spendable on cosmetic UI themes and avatar accent icons.

## Stack

React + TypeScript + Vite + Tailwind (client), Node + Express + TypeScript + Prisma + SQLite (server), npm workspaces monorepo.

## Getting started

Requires Node 20+.

```bash
npm run setup   # installs dependencies, runs the initial DB migration, and seeds the shop catalog
npm run dev     # starts the server (:3001) and client (:5173) together
```

Then open http://localhost:5173.

## Connecting Canvas LMS (optional)

1. In Canvas, go to **Account → Settings → New Access Token** and generate a token.
2. In LockIn, go to **Settings**, enter your Canvas domain (e.g. `school.instructure.com`) and the access token, then save.
3. Use "Sync Now" on the Tasks page (or wait for the automatic hourly sync) to pull in your assignments.

Canvas-sourced tasks are read-only locally — you can check them off, but title/due date edits and deletes are blocked since they're kept in sync from Canvas.

## Project structure

```
client/   React + Vite frontend
server/   Express API + Prisma schema/migrations
```

Currency point values are tunable in `server/src/config/points.config.ts`.

## Scripts

- `npm run dev` — run client + server together
- `npm run setup` — install, migrate, and seed in one step
- `npm run db:studio` — open Prisma Studio to inspect the local SQLite database
- `npm run build` — production build of both workspaces
