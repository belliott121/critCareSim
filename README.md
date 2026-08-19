# Critical Rounds

Critical Rounds is a deterministic ICU clinical-reasoning simulator. The current vertical slice covers massive pulmonary embolism with acute RV failure and includes physiologic consequences, bedside monitoring, POCUS, structured events, and faculty-authored STOP & DISCUSS debriefs.

## Requirements

- Node.js 20 or newer
- npm
- Docker Desktop, OrbStack, Podman Desktop, or another Docker-compatible runtime **only if running Supabase locally**
- At least 7 GB of memory available to Docker for the complete local Supabase stack

## Install

```bash
git clone <repository-url>
cd critCareSim
npm install
```

## Launch the app without Supabase

The current PE simulation uses the authored seed case in source control, so it can run without a database while persistence is under development:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Option A: launch with local Supabase

Local mode runs Postgres, Auth, Storage, Realtime, Studio, and the API in Docker. It is isolated from the hosted/main database and is the recommended mode for schema work and testing.

1. Start Docker Desktop or another compatible container runtime.
2. Start Supabase:

   ```bash
   npm run supabase:start
   ```

   The first run downloads the container images and can take several minutes. Migrations and `supabase/seed.sql` are applied automatically.

3. Print the generated local URLs and keys:

   ```bash
   npm run supabase:status
   ```

4. Create the active environment file:

   ```bash
   cp .env.local.example .env.local
   ```

5. In `.env.local`, replace the placeholder keys using the status output:

   - `NEXT_PUBLIC_SUPABASE_URL` ← local API URL, configured here as `http://127.0.0.1:56321`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` ← local anon/publishable key
   - `SUPABASE_SERVICE_ROLE_KEY` ← local service-role/secret key; server-only and optional for the current UI

6. Launch Next.js:

   ```bash
   npm run dev
   ```

Local services:

| Service | Default address |
|---|---|
| Application | [http://localhost:3000](http://localhost:3000) |
| Supabase API | [http://127.0.0.1:56321](http://127.0.0.1:56321) |
| PostgreSQL | `postgresql://postgres:postgres@127.0.0.1:56322/postgres` |
| Supabase Studio | [http://127.0.0.1:56323](http://127.0.0.1:56323) |
| Mailpit | [http://127.0.0.1:56324](http://127.0.0.1:56324) |

Useful local commands:

```bash
npm run supabase:status  # show URLs, keys, and container status
npm run supabase:lint    # lint the local Postgres schema
npm run supabase:reset   # DESTRUCTIVE: rebuild only the local DB from migrations + seed
npm run supabase:stop    # stop containers while preserving local data
```

The local stack is development-only. It has default credentials and no production hardening; never expose it publicly.

This repository uses the `5632x` port range so it can coexist with another Supabase project using the CLI defaults (`5432x`). The committed values in `supabase/config.toml` are authoritative; `npm run supabase:status` always shows the actual addresses.

## Option B: launch against the hosted/main Supabase database

Hosted mode does not require Docker. Use it only when you intentionally need shared data from the hosted project.

1. Copy the hosted environment template:

   ```bash
   cp .env.remote.example .env.local
   ```

2. In the Supabase Dashboard, open the main project and go to **Project Settings → API**. Add its values to `.env.local`:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_HOSTED_ANON_OR_PUBLISHABLE_KEY
   SUPABASE_SERVICE_ROLE_KEY=YOUR_HOSTED_SERVICE_ROLE_KEY
   ```

   The service-role key is optional for the current UI. If supplied, it must remain server-only—never rename it with a `NEXT_PUBLIC_` prefix.

3. Launch the application:

   ```bash
   npm run dev
   ```

Changing `.env.local` requires restarting the Next.js development server.

### Link the CLI to the hosted project

Linking is needed only for migration management, not for ordinary app startup:

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase migration list
```

Before applying migrations to the hosted database, preview them:

```bash
npx supabase db push --linked --dry-run
npx supabase db push --linked
```

Do not run `supabase db reset --linked` against the main database. That command deletes remote data. The repository's `npm run supabase:reset` script includes `--local` deliberately and cannot target the linked database.

## Switching between local and hosted modes

The application reads one file: `.env.local`.

- Local: copy `.env.local.example` to `.env.local`, then fill in local keys from `npm run supabase:status`.
- Hosted/main: copy `.env.remote.example` to `.env.local`, then fill in hosted project keys.
- Restart `npm run dev` after switching.

`.env.local` is gitignored. Never commit credentials.

## Database workflow

The committed source of truth is `supabase/migrations/`. New migrations should be tested locally before they are considered for the hosted database:

```bash
npx supabase migration new describe_the_change
npm run supabase:reset
npm run supabase:lint
```

If the main database existed before this local setup and already contains schema changes, link it and run `npx supabase db pull` before pushing anything. Review the generated migration carefully and verify it with a local reset.

## Quality checks

```bash
npm run lint
npm test
npm run test:e2e
npm run build
```

## Medical safety

This application is for education, not patient care. Deterministic authored rules control physiology. AI must never determine patient state, outcomes, or scoring.

## Further reading

- [Supabase local development](https://supabase.com/docs/guides/local-development)
- [Supabase CLI workflow](https://supabase.com/docs/guides/local-development/cli-workflows)
