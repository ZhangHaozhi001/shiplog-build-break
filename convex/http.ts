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
      headers: { "Content-Type": "text/html; charset=utf-8" },
    }),
  ),
});

http.route({
  path: "/health",
  method: "GET",
  handler: httpAction(async () =>
    new Response(JSON.stringify({ ok: true, app: "ShipLog" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }),
  ),
});

export default http;
