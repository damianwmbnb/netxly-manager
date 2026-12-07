const { kv } = require('@vercel/kv');
const { verify, cookie } = require('../lib/auth');
const KEY = 'netxly:data';

module.exports = async (req, res) => {
  if (!verify(cookie(req))) return res.status(401).json({ error: 'No autorizado' });
  if (req.method === 'GET') return res.json((await kv.get(KEY)) || null);
  if (req.method === 'PUT') {
    let b = req.body;
    if (typeof b === 'string') b = JSON.parse(b);
    if (!b || !Array.isArray(b.services)) return res.status(400).json({ error: 'Datos inválidos' });
    await kv.set(KEY, b);
    return res.json({ ok: true });
  }
  res.status(405).end();
};
