# Put the site online (Cloudflare, free, no card)

You need: this GitHub repository and a free Cloudflare account.

## 1. Create the Cloudflare account
Go to https://dash.cloudflare.com/sign-up and sign up with your email. No card is asked.

## 2. Connect the repository
1. In Cloudflare, open **Workers & Pages** (left menu, under Compute).
2. Click **Create application**, then **Import a repository** (or "Connect to Git").
3. Connect your GitHub account and choose the repository `Evaluation-Forms-Dashboard`.
4. Leave the project name as `cpka-performance-hub` (it must match the name in `wrangler.jsonc`).
5. Leave the build and deploy commands as they are and click **Save and Deploy**.
6. Wait for the build to finish (1 to 3 minutes). It creates the database by itself.

If the build fails with a message about the database, see "If the database step fails" below.

## 3. Set the management password
1. Open the new project, go to **Settings**, then **Variables and Secrets**.
2. Click **Add**. Type: **Secret**. Name: `ADMIN_PASSWORD`. Value: your password (at least 8 characters).
3. Click **Deploy** to save.

## 4. Open the site
Your address is shown on the project page, like `https://cpka-performance-hub.YOURNAME.workers.dev`.
Open it, sign in under **Management**, go to **Roster**, and use **Download all links (CSV)**.
Send each person only their own link.

## If the database step fails
1. In Cloudflare open **Storage & databases**, then **D1 SQL database**, then **Create database**. Name it `cpka-hub-db`.
2. Copy its **Database ID**.
3. In GitHub open `wrangler.jsonc`, click the pencil icon, and change the database line to:
   `{ "binding": "DB", "database_name": "cpka-hub-db", "database_id": "PASTE-ID-HERE" }`
4. Commit. Cloudflare rebuilds by itself.

## Changing things later
- **Password:** change the `ADMIN_PASSWORD` secret in Settings, then Deploy. Everyone signed in as management is signed out.
- **Backups:** Cloudflare keeps 30 days of database history (D1 Time Travel). For your own copy, sign in as management and open `/api/admin/backup`.
- **Limits:** the free plan allows 100,000 requests a day, far more than this site needs.
