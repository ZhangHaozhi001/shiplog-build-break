import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { SITE_HTML } from "./siteHtml";

const http = httpRouter();

http.route({
  path: "/",
  method: "GET",
  handler: httpAction(async () =>
    new Response(SITE_HTML, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" },
    }),
  ),
});

http.route({
  path: "/health",
  method: "GET",
  handler: httpAction(async () =>
    new Response(JSON.stringify({ ok: true, app: "ShipLog" }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    }),
  ),
});

http.route({
  path: "/favicon.ico",
  method: "GET",
  handler: httpAction(async () => new Response(null, { status: 204 })),
});

export default http;
