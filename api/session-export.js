// BERLIN_MD · Vercel pair site — POST /api/session-export → Railway POST /session/export
// Returns the portable session ID only to whoever started that pairing
// (one-time token from the /pair response). Forwarded as-is, never logged.
const { readJsonBody, forwardJson } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  const body = await readJsonBody(req);
  return forwardJson(res, '/session/export', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};
