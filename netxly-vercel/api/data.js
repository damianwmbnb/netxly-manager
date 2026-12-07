const { Redis } = require('@upstash/redis');
const { verify, cookie } = require('../lib/auth');

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_KV_REST_API_TOKEN,
});
const KEY = 'netxly:data';

module.exports = async (req, res) => {
  if (!verify(cookie(req))) return res.status(401).json({ error: 'No autorizado' });
  if (req.method === 'GET') return res.json((await redis.get(KEY)) || null);
  if (req.method === 'PUT') {
    let b = req.body;
    if (typeof b === 'string') b = JSON.parse(b);
    if (!b || !Array.isArray(b.services)) return res.status(400).json({ error: 'Datos inválidos' });
    await redis.set(KEY, b);
    return res.json({ ok: true });
  }
  res.status(405).end();
};
