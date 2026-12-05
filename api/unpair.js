// BERLIN_MD · Vercel pair site — POST /api/unpair → Railway POST /unpair
// Deletes the number's public pairing session on the bot (the
// website's ".despair"), so it can pair again from scratch.
const { readJsonBody, forwardJson } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  const body = await readJsonBody(req);
  return forwardJson(res, '/unpair', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};
