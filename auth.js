const crypto = require('crypto');
const secret = () => process.env.SESSION_SECRET || '';

function sign(user) {
  const body = Buffer.from(JSON.stringify({ u: user, exp: Date.now() + 7 * 864e5 })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  return body + '.' + sig;
}
function verify(tok) {
  if (!tok || !secret()) return null;
  const [b, s] = tok.split('.');
  if (!b || !s) return null;
  const e = crypto.createHmac('sha256', secret()).update(b).digest('base64url');
  if (e.length !== s.length || !crypto.timingSafeEqual(Buffer.from(e), Buffer.from(s))) return null;
  const p = JSON.parse(Buffer.from(b, 'base64url').toString());
  return p.exp > Date.now() ? p : null;
}
function cookie(req) {
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)nx=([^;]+)/);
  return m ? m[1] : null;
}
function safeEq(a, b) {
  const x = Buffer.from(String(a ?? '')), y = Buffer.from(String(b ?? ''));
  return b !== undefined && x.length === y.length && crypto.timingSafeEqual(x, y);
}
module.exports = { sign, verify, cookie, safeEq };
