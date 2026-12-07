const { sign, safeEq } = require('../lib/auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  const ok = safeEq(b?.user, process.env.ADMIN_USER) & safeEq(b?.pass, process.env.ADMIN_PASS);
  if (!ok) {
    await new Promise(r => setTimeout(r, 800)); // frena intentos de adivinar la clave
    return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  }
  res.setHeader('Set-Cookie', `nx=${sign(b.user)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`);
  res.json({ ok: true });
};
