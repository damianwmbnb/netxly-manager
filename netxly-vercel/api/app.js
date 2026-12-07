const fs = require('fs');
const path = require('path');
const { verify, cookie } = require('../lib/auth');

module.exports = (req, res) => {
  if (!verify(cookie(req))) return res.redirect(302, '/login.html');
  const html = fs.readFileSync(path.join(__dirname, '..', 'private', 'app.html'), 'utf8');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.send(html);
};
