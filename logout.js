module.exports = (req, res) => {
  res.setHeader('Set-Cookie', 'nx=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0');
  res.json({ ok: true });
};
