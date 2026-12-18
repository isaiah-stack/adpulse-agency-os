# AdPulse Agency OS

Agency dashboard for paid-ads clients: unit economics, M-Pesa prepaid balance (16% VAT),
creative diagnostics, WhatsApp CRM and client reports.

- **Live:** https://adpulse-agency-os-omwami.vercel.app/
- **Stack:** React + Vite + Tailwind (front end), Supabase (auth + database), Vercel (hosting,
  serverless functions in `api/`, daily cron).

## Run it locally

Requires Node.js 20+ and Git.

```bash
git clone https://github.com/isaiah-stack/adpulse-agency-os.git
cd adpulse-agency-os
npm install
```

Create `.env.local` (never committed) with the **public** Supabase values; the live site sends
the same ones to every browser:

```bash
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable / anon key>
```

Then:

```bash
npm run dev        # http://localhost:5173 — sign in with your normal AdPulse login
```

Without `.env.local` the app runs in **local demo mode** (sample data stored in the browser).

In development, `/api/*` requests (Sync now, team invites) are forwarded to the live Vercel
functions, so they act on the live data. Set `VITE_API_PROXY_TARGET` in `.env.local` to point
them elsewhere, for example `http://localhost:3000` when running `vercel dev`.

Checks before pushing:

```bash
npm run lint
npm run build
```

## Publishing

Vercel deploys automatically:

- push a **branch** → preview deployment
- merge into **main** → production (live site)

Work on a branch, check the preview, then merge.

## Server settings (Vercel → Settings → Environment Variables)

| Name | What it is |
|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Public Supabase values (also used by the browser) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key — never expose or prefix with `VITE_` |
| `META_ACCESS_TOKEN` | Read-only Meta system-user token (`ads_read`, View performance) |
| `CRON_SECRET` | Random string; protects `/api/sync-meta` (`openssl rand -hex 32`) |

After changing any of these, redeploy.

## Meta sync

`api/sync-meta.js` runs daily at 03:00 UTC (06:00 Nairobi) via Vercel Cron, and on demand from
the **Sync now** button (admins only). It reads the last 30 days of ad-level insights for each
workspace's Meta ad account and updates spend, impressions, outbound clicks, 3-second views and
leads (WhatsApp conversations), plus prepaid spend since the first top-up.

Each workspace's ad account ID is edited by clicking the **ACT …** badge in the top bar.

The token must come from a **system user** in the Business portfolio that owns the ad account
(Business settings → Users → System users; requires full control of the portfolio), with only
`ads_read` and **View performance** on the ad account. Tokens tied to a personal login stop
working when that person's password or session changes.

## Database

`supabase/schema.sql` creates tables, row-level security and seed data. Run it in the Supabase
SQL editor; it is safe to re-run.

## Android app

The `android/` folder is an Android Studio project (Capacitor) that packages this same app
as an installable Android app (`com.krescent.adpulse`). It uses the same login and live data
as the website; Sync now and team invites call the live Vercel functions.

Needs Android Studio (it includes the Java and Android SDK the build uses).

```bash
npm run android:open   # build the web app, copy it into android/, open Android Studio
```

In Android Studio press **Run** to install on a connected phone (USB debugging on) or the
emulator, or use **Build > Build App Bundle(s) / APK(s) > Build APK(s)** to get an APK file
to install on any Android phone.

After changing the app, run `npm run android:sync` again (or `android:open`) so the phone app
gets the new version. The website still updates by pushing to `main`; the phone app updates
when you rebuild and reinstall it.
