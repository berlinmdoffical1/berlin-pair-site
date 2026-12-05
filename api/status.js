// BERLIN_MD · Vercel pair site — GET /api/status?number= → Railway GET /status?number=
// Returns { ok, number, known, linked, sessionId } from the bot.
const { forwardJson } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  const number = (req.query && req.query.number) || '';
  return forwardJson(res, '/status?number=' + encodeURIComponent(number), { method: 'GET' });
};
