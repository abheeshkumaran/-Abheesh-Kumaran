import { Router } from 'express';
import Message from '../models/Message.js';
import { isDBConnected } from '../config/db.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', async (req, res) => {
  const { name, email, subject = '', message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ ok: false, error: 'Name, email and message are required.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }

  // No database yet: tell the client to fall back to email.
  if (!isDBConnected()) {
    return res.status(503).json({ ok: false, stored: false, error: 'Message storage is not configured.' });
  }

  try {
    await Message.create({ name, email, subject, message });
    res.status(201).json({ ok: true, stored: true });
  } catch (err) {
    console.error('[contact]', err.message);
    res.status(500).json({ ok: false, error: 'Could not save your message.' });
  }
});

export default router;
