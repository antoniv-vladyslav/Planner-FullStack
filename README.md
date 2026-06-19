# Event Planner

A full-stack event planner: a calendar where authenticated users add, edit, delete
and search their events, view them as a calendar or a list, and filter by importance.

Built as a **frontend-only Next.js app** — all database logic lives in `'use server'`
actions; the only `/api` route is NextAuth.

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript** (strict)
- **MUI 9** + Emotion · **MUI X** date pickers · **notistack** (toasts)
- **Zustand** (client UI state) · **React Hook Form** + **Zod** (forms & validation)
- **next-intl** — i18n (Ukrainian / English, cookie-based, with a switcher)
- **Auth.js v5** (Credentials + Google OAuth) + `@auth/prisma-adapter`
  - **jose** access (15 min) + refresh (7 days) tokens with **rotation & reuse detection**
- **Prisma 6** + **PostgreSQL**
- **Docker** (multi-stage, standalone output) + docker-compose
- **Vitest** + **Playwright**

## Features

- Email/password and Google sign-in; every user sees only their own events.
- JWT-protected access; short-lived access token + rotating refresh token (hashed in DB).
- Create / edit / delete events (title, date & time, description, importance:
  normal / important / critical).
- Calendar and list views; filter by importance; keyword search.
- Soft delete with **undo**; optimistic concurrency (version check).
- Light / dark theme; UK / EN language switcher.
- Security headers (CSP, HSTS, …), in-memory rate limiting on auth, `/health` endpoint.

## Getting started

### 1. Environment

```bash
cp .env.example .env
```

Fill in `.env`:

- `AUTH_SECRET`, `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET` — generate with
  `openssl rand -base64 48` (or `npx auth secret` for `AUTH_SECRET`).
- `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` — from Google Cloud Console
  (OAuth client; authorized redirect URI `http://localhost:3000/api/auth/callback/google`).
  Optional — leave empty to use email/password only.

### 2. Run with Docker (full stack)

```bash
docker compose up --build
docker compose exec app npx prisma migrate deploy
```

App on http://localhost:3000, PostgreSQL on `5432`.

### 3. Run locally (Postgres in Docker, app on host)

```bash
docker compose up -d db        # PostgreSQL only
npm install
npm run db:migrate             # create schema
npm run db:seed                # demo user + sample events
npm run dev                    # http://localhost:3000
```

Demo account: **`demo@planer.app`** / **`demo12345`**.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` / `start` | Production build / serve |
| `npm run lint` / `typecheck` | ESLint / `tsc --noEmit` |
| `npm run db:migrate` / `db:deploy` | Prisma migrate (dev / deploy) |
| `npm run db:seed` / `db:studio` | Seed data / Prisma Studio |

## Architecture

```
app/
  (auth)/login, register          public pages
  (dashboard)/calendar            protected — layout guards via verifySession()
  api/auth/[...nextauth]          the only /api route
  health                          DB-backed health check
lib/
  actions/   events.ts, auth.ts   'use server' — all mutations
  auth/      auth.ts, auth.config.ts (edge), tokens.ts (jose), dal.ts
  db/        prisma.ts (singleton)
  queries/   events.ts            read-side data access
  validation/                     shared Zod schemas
components/  events/, layout/, providers/, ui/
prisma/      schema.prisma, migrations/, seed.ts
proxy.ts     route protection (Next 16 middleware)
```

**Data flow.** Server Components read through a `server-only` data layer; client forms
call `'use server'` actions, which revalidate the route on success.

## Security

Server Actions are public POST endpoints, so security is enforced in depth:

1. **`proxy.ts`** — coarse gate (redirects unauthenticated users).
2. **`verifySession()` (DAL)** — re-checks auth and verifies the access JWT inside every
   action and protected layout; `userId` always comes from the session, never the client.
3. **Ownership / IDOR** — every query and mutation is scoped to `userId`; updates/deletes
   use `updateMany({ where: { id, userId } })`.
4. **Validation** — Zod on the server for every input.
5. **Tokens** — access (15 min, jose JWT) + refresh (7 days) rotated on use, stored
   hashed (SHA-256) with reuse detection; bcrypt (cost 12) for passwords.
6. **Headers** — CSP, HSTS, X-Frame-Options, etc.; rate limiting on login/register
   and event creation; `server-only` on the data layer.

> Rate limiting is in-memory (best-effort, single-instance) — use a shared store such
> as Redis for multi-instance deployments. `X-Forwarded-For` is honored only when
> `TRUST_PROXY=true`, which you should set only behind a reverse proxy that sanitizes it.

## i18n

`next-intl` without URL routing — locale is read from a cookie (`uk` default) and changed
via the header switcher. Messages live in `messages/{uk,en}.json`.

## Testing

```bash
npm run test       # Vitest unit tests
npm run test:e2e   # Playwright end-to-end
```
