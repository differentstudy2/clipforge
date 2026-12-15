/* ClipForge Archive.org import proxy — Cloudflare Pages Function.
 *
 * Twin of api/fetch.js (Vercel). Why this exists: archive.org download
 * links redirect to dn*.us.archive.org, and neither sends
 * Access-Control-Allow-Origin, so the browser cannot fetch them
 * directly (CORS). This function streams the public file through so
 * the YouTube Uploader's URL import can add Archive.org videos to
 * the queue. Route: /api/fetch?url=<encoded archive.org URL>
 *
 * STRICT allowlist: https URLs on archive.org / *.archive.org only.
 * Every redirect hop is re-validated, so it cannot be used as an
 * open proxy. Bandwidth counts against the Cloudflare account.
 */

const ARCHIVE_HOST = /(^|\.)archive\.org$/i;

function parseAllowed(raw) {
  let u;
  try { u = new URL(String(raw || "")); } catch (e) { return null; }
  if (u.protocol !== "https:") return null;
  if (u.username || u.password) return null;
  if (!ARCHIVE_HOST.test(u.hostname)) return null;
  return u;
}

export function isAllowedArchiveUrl(raw) { return !!parseAllowed(raw); }

function jsonResponse(status, obj) {
  return new Response(JSON.stringify(obj), {
    status: status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequest(context) {
  const request = context.request;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse(405, { error: "method_not_allowed" });
  }

  const target = new URL(request.url).searchParams.get("url");
  if (!target) return jsonResponse(400, { error: "missing_url" });

  let current = parseAllowed(target);
  if (!current) {
    return jsonResponse(403, {
      error: "host_not_allowed",
      detail: "Only https://archive.org (and its subdomains) can be proxied."
    });
  }

  let upstream = null;
  try {
    for (let hop = 0; hop <= 5; hop++) {
      const headers = { "User-Agent": "ClipForge/2.1.1 (+archive import)" };
      const range = request.headers.get("range");
      if (range) headers.Range = range;
      upstream = await fetch(current.toString(), {
        method: request.method,
        headers: headers,
        redirect: "manual"
      });
      if (upstream.status >= 300 && upstream.status < 400 &&
          upstream.headers.get("location")) {
        const next = parseAllowed(
          new URL(upstream.headers.get("location"), current).toString());
        if (!next) return jsonResponse(403, { error: "redirect_not_allowed" });
        current = next;
        continue;
      }
      break;
    }
  } catch (e) {
    return jsonResponse(502, { error: "upstream_unreachable" });
  }
  if (!upstream) return jsonResponse(502, { error: "upstream_unreachable" });

  const out = new Headers({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers":
      "Content-Length, Content-Type, Content-Disposition, Content-Range",
    "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800"
  });
  ["content-type", "content-length", "content-disposition",
   "content-range", "accept-ranges"].forEach(function (h) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  });

  /* Stream the body through untouched (no buffering of large files). */
  return new Response(request.method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    headers: out
  });
}
