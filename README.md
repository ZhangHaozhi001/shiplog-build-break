# ShipLog — Build Break Week 1

**Live:** https://hidden-viper-994.convex.site/  ·  **Health:** https://hidden-viper-994.convex.site/health

A realtime build journal: log what you shipped today and the feed updates
live for everyone — no refresh. Built for Build Break Week 1
(Convex + Sentry partner stack).

## Try it in 30 seconds
1. Open the live URL in two windows.
2. Log a ship in one window (title required, details optional).
3. Watch it appear in the other window via a Convex realtime subscription;
   like it, or filter the feed. There is deliberately no public delete.

## How it works
- **Convex** is the real backend, not a mock: `ships` table
  (`convex/schema.ts`), `ships:list` query and `ships:add` / `ships:like`
  mutations (`convex/ships.ts`) with server-side validation
  (trim, 140/2000-char caps, empty title rejected, like count capped).
- The page is served from Convex HTTP actions (`convex/http.ts`,
  `/` + `/health`); the client subscribes with `ConvexClient`
  (websocket) and falls back to HTTP polling if realtime is unavailable.
  No localStorage data store.
- **Sentry** browser SDK is wired in code (error capture on every failure
  path, `tracesSampleRate: 0.2`) and initializes only when a real DSN is
  injected via `window.SENTRY_DSN`. No DSN is faked in this repo — the
  badge on the page says "DSN pending injection" until one is provided.

## Run / deploy
```bash
npm install
npm run check       # offline: siteHtml sync + JS syntax + secret scan
npx tsc --noEmit -p convex/tsconfig.json
# Agent-mode temp project (dev deployment, dev:-prefixed key):
CONVEX_DEPLOY_KEY=<dev key> npx convex dev --once
# Claimed project production deploy:
npx convex deploy   # needs a prod CONVEX_DEPLOY_KEY (agent flow: https://convex.dev/auth.md)
```
`app/index.html` is the source page; `convex/siteHtml.ts` is its generated
copy — regenerate both together (`npm run check` asserts they match).
Build log: `hackathon.md`.
