/* ClipForge Archive.org import proxy (v1.7.2).
 *
 * Why this exists: archive.org download links redirect to
 * dn*.us.archive.org, and neither sends Access-Control-Allow-Origin,
 * so the browser cannot fetch them directly (CORS). This serverless
 * function streams the public file through so the YouTube Uploader's
 * URL import can add Archive.org videos to the queue.
 *
 * STRICT allowlist: https URLs on archive.org / *.archive.org only.
 * Every redirect hop is re-validated, so it cannot be used as an open
 * proxy. Bandwidth counts against the Vercel project.
 */
"use strict";

var ARCHIVE_HOST = /(^|\.)archive\.org$/i;

function parseAllowed(raw) {
  var u;
  try { u = new URL(String(raw || "")); } catch (e) { return null; }
  if (u.protocol !== "https:") return null;
  if (u.username || u.password) return null;
  if (!ARCHIVE_HOST.test(u.hostname)) return null;
  return u;
}

function isAllowedArchiveUrl(raw) { return !!parseAllowed(raw); }

function sendJson(res, status, obj) {
  var body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(res, 405, { error: "method_not_allowed" });
  }
  var target = null;
  try {
    target = new URL(req.url, "https://clipforge.invalid")
      .searchParams.get("url");
  } catch (e) { /* handled below */ }
  if (!target) return sendJson(res, 400, { error: "missing_url" });

  var current = parseAllowed(target);
  if (!current) {
    return sendJson(res, 403, {
      error: "host_not_allowed",
      detail: "Only https://archive.org (and its subdomains) can be proxied."
    });
  }

  var upstream = null;
  try {
    for (var hop = 0; hop <= 5; hop++) {
      var headers = { "User-Agent": "ClipForge/1.7.2 (+archive import)" };
      if (req.headers && req.headers.range) headers.Range = req.headers.range;
      upstream = await fetch(current.toString(), {
        method: req.method,
        headers: headers,
        redirect: "manual"
      });
      if (upstream.status >= 300 && upstream.status < 400 &&
          upstream.headers.get("location")) {
        var next = parseAllowed(
          new URL(upstream.headers.get("location"), current).toString());
        if (!next) {
          return sendJson(res, 403, { error: "redirect_not_allowed" });
        }
        current = next;
        continue;
      }
      break;
    }
  } catch (e) {
    return sendJson(res, 502, { error: "upstream_unreachable" });
  }
  if (!upstream) return sendJson(res, 502, { error: "upstream_unreachable" });

  var out = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers":
      "Content-Length, Content-Type, Content-Disposition, Content-Range",
    "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800"
  };
  ["content-type", "content-length", "content-disposition",
   "content-range", "accept-ranges"].forEach(function (h) {
    var v = upstream.headers.get(h);
    if (v) out[h] = v;
  });

  res.writeHead(upstream.status, out);
  if (req.method === "HEAD" || !upstream.body) { res.end(); return; }

  try {
    for await (var chunk of upstream.body) {
      if (!res.write(Buffer.from(chunk))) {
        await new Promise(function (resolve) { res.once("drain", resolve); });
      }
    }
    res.end();
  } catch (e) {
    try { res.destroy(); } catch (e2) { /* already gone */ }
  }
}

module.exports = handler;
module.exports.isAllowedArchiveUrl = isAllowedArchiveUrl;
