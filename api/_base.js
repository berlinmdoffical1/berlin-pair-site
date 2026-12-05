// ─────────────────────────────────────────────
// BERLIN_MD · Vercel pair site — shared proxy base
// The bot itself lives on Railway; this site only forwards to it,
// because the Railway pair-server sends no CORS headers, so the
// browser page must call same-origin /api/* endpoints instead.
// Files starting with "_" in /api are not routes on Vercel.
// ─────────────────────────────────────────────

const RAILWAY_BASE = 'https://worker-production-f8800379.up.railway.app';

// Read a JSON request body. Vercel pre-parses JSON bodies into
// req.body; fall back to reading the raw stream just in case.
async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object') return req.body;
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString('utf8');
  if (!text) return {};
  try { return JSON.parse(text); } catch { return {}; }
}

// Forward a request to the Railway pair-server and pass the
// upstream status code and body straight back to the browser.
async function forwardJson(res, path, options) {
  try {
    const up = await fetch(RAILWAY_BASE + path, options);
    const text = await up.text();
    res.statusCode = up.status;
    res.setHeader('Content-Type', up.headers.get('content-type') || 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(text);
  } catch {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'UPSTREAM_UNREACHABLE' }));
  }
}

module.exports = { RAILWAY_BASE, readJsonBody, forwardJson };
