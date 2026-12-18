// BERLIN_MD · Vercel pair site — POST /api/session-connect → Railway POST /session/connect
// Connects a pasted session ID. The bot waits for the session to come
// online before answering, so this can take 30-50s (see vercel.json
// maxDuration). The session ID is forwarded as-is and never logged here.
const { readJsonBody, forwardJson } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  const body = await readJsonBody(req);
  return forwardJson(res, '/session/connect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};
