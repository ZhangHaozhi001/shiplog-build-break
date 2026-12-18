# ShipLog — Build Break Week 1

Realtime build journal: log what you shipped today, feed updates live.
Backend: Convex `ships` table (query `ships:list`, mutations `ships:add` / `ships:like`; no public delete).
Frontend: `app/index.html`, also served at the Convex `.convex.site` root by `convex/http.ts`
(`convex/siteHtml.ts` is a generated copy of the HTML — regenerate both together).
Errors: Sentry browser SDK wired in the page; it initializes only when a real DSN is
injected via `window.SENTRY_DSN`. No DSN is faked in this repo — pending injection.

## Run / deploy
```bash
npm install
npm run check       # offline: siteHtml sync + JS syntax + secret scan
# Agent-mode temp project (dev deployment, dev:-prefixed key):
CONVEX_DEPLOY_KEY=<dev key> npx convex dev --once
# Claimed project production deploy:
npx convex deploy   # needs a prod CONVEX_DEPLOY_KEY (agent flow: https://convex.dev/auth.md)
```
