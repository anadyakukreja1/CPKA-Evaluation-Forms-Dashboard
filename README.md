# CPKA Performance Hub

Half-yearly evaluation and feedback forms for Design Leads, Coordinators and Producers.
Runs on Cloudflare Workers with a D1 database. See DEPLOY.md to put it online.

- Each person opens a personal link (`/?k=...`) and can only fill the forms they are allowed to:
  a DL fills self, their DCs and their DPs; a DC fills self and their DPs; a DP fills their own.
- Management signs in with the `ADMIN_PASSWORD` secret to see every form, the dashboard, the roster and the links.
- Anyone with a personal link can act as that person, so send each link privately.
- There is no button yet to replace a leaked link. Ask for it to be added.

Files: `worker.js` (server), `public/` (pages), `seed/people.json` (starting roster), `wrangler.jsonc` (Cloudflare settings).
