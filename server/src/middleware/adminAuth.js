import crypto from 'node:crypto';

const hash = (s) => crypto.createHash('sha256').update(String(s)).digest();

export function checkPassword(given) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !given) return false;
  return crypto.timingSafeEqual(hash(given), hash(expected));
}

export function adminAuth(req, res, next) {
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(503).json({ ok: false, error: 'ADMIN_PASSWORD is not set on the server.' });
  }
  if (!checkPassword(req.get('x-admin-password'))) {
    return res.status(401).json({ ok: false, error: 'Wrong password.' });
  }
  next();
}
