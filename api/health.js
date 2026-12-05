// BERLIN_MD · Vercel pair site — GET /api/health → Railway GET /health
// Returns { ok: true, bot: 'BERLIN_MD' } from the bot; the page polls
// this every 15s to show the bot's live status and response speed.
const { forwardJson } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  return forwardJson(res, '/health', { method: 'GET' });
};
