# krishnachintakayala.com — Portfolio

Personal portfolio of **Krishna Chintakayala** (Android Lead @ U.S. Bank).
Next.js (TypeScript) frontend + API in a single app, PostgreSQL for contact
messages, deployed on **Dokploy** via Docker Compose.

## Do we need a database?

**Only for the contact form.** The portfolio pages (hero, experience, skills,
projects) are static content baked into the app — they need no database.

The contact form backend (`POST /api/contact`) stores each message in Postgres
(`messages` table, created automatically on first use) and optionally emails
you a notification. If you removed the form or made it mailto-only, you could
drop the `db` service entirely. Keeping Postgres means no visitor message is
ever lost if SMTP is down or unconfigured — email is best-effort, the DB is
the record.

## Run locally

```bash
docker compose up --build
# site:    http://localhost:3000
# health:  http://localhost:3000/api/health
```

Or without Docker (needs a Postgres reachable via `DATABASE_URL`):

```bash
npm install
DATABASE_URL=postgresql://portfolio:password@localhost:5432/portfolio npm run dev
```

## Deploying on Dokploy

1. **DNS first:** point `krishnachintakayala.com` (A record) and `www`
   (CNAME/A) at your Dokploy server's IP. The domain currently has no DNS.
2. In Dokploy, create a **Compose** application from this Git repo
   (`docker-compose.yml` at the repo root).
3. **Environment:** set a strong `POSTGRES_PASSWORD` (required — see
   `.env.example`). Optionally set `CONTACT_TO_EMAIL` + `SMTP_*` to also get
   an email for every message.
4. **Domains:** add `krishnachintakayala.com` → service `app`, port `3000`,
   with HTTPS / Let's Encrypt enabled. (The `3000:3000` port mapping in the
   compose file is for local use; in Dokploy you may remove it once the
   domain routing above is set.)
5. **Deploy.** The `db` service keeps data in the `db_data` volume, is not
   exposed outside the compose network, and the app waits for its healthcheck.

To read messages later, use Dokploy's database access or:

```bash
docker compose exec db psql -U portfolio -d portfolio -c "SELECT * FROM messages ORDER BY created_at DESC;"
```

## Structure

| Path | What it is |
|---|---|
| `app/page.tsx` | Portfolio page (hero, about, experience, skills, projects) |
| `app/api/contact/route.ts` | `POST /api/contact` — validate → store in Postgres → notify by email |
| `app/api/health/route.ts` | `GET /api/health` — app + DB status |
| `lib/db.ts` | Postgres pool + `messages` table |
| `lib/mail.ts` | Optional SMTP notification (no-op when SMTP env vars are unset) |
| `components/ContactForm.tsx` | Contact form UI |
| `docker-compose.yml` / `Dockerfile` | Dokploy deployment (app + Postgres) |
