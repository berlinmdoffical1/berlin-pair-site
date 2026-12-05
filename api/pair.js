// BERLIN_MD · Vercel pair site — POST /api/pair → Railway POST /pair
// Starts a public pairing session on the bot and returns its code.
// Note: the Railway side can take up to ~90s to answer (it waits for
// WhatsApp to issue the code); see vercel.json for maxDuration.
const { readJsonBody, forwardJson } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  const body = await readJsonBody(req);
  return forwardJson(res, '/pair', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};
