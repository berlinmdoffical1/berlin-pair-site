// BERLIN_MD · Vercel pair site — GET /api/img.jpg → Railway GET /img.jpg
// Serves the website photo (assets/berlin-connect.jpg on the bot).
// Reached via the /api/img.jpg rewrite in vercel.json.
const { RAILWAY_BASE } = require('./_base');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
  }
  try {
    const up = await fetch(RAILWAY_BASE + '/img.jpg');
    const buf = Buffer.from(await up.arrayBuffer());
    res.statusCode = up.status;
    res.setHeader('Content-Type', up.headers.get('content-type') || 'image/jpeg');
    const cache = up.headers.get('cache-control');
    if (cache) res.setHeader('Cache-Control', cache);
    return res.end(buf);
  } catch {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'text/plain');
    return res.end('no image');
  }
};
