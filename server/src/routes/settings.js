import { Router } from 'express';
import { adminAuth } from '../middleware/adminAuth.js';
import { getSetting, setSetting } from '../store/settings.js';

const router = Router();

/** Pulls the file id out of the usual Google Drive link formats. */
export function parseDriveId(link) {
  if (!link) return null;
  const s = String(link).trim();
  const patterns = [
    /drive\.google\.com\/file\/d\/([\w-]{10,})/, // /file/d/<id>/view
    /drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]{10,})/, // open?id=<id>, uc?id=<id>
    /docs\.google\.com\/\w+\/d\/([\w-]{10,})/, // docs/document/d/<id>
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) return m[1];
  }
  return null;
}

// Public: the site reads which résumé to show.
router.get('/', async (_req, res) => {
  const resume = await getSetting('resume');
  res.json({ ok: true, resume: resume ? { driveId: resume.driveId, updatedAt: resume.updatedAt } : null });
});

// Admin: check the password (used by the login screen).
router.post('/login', adminAuth, (_req, res) => res.json({ ok: true }));

// Admin: replace the résumé with a Google Drive link.
router.put('/resume', adminAuth, async (req, res) => {
  const driveId = parseDriveId(req.body?.driveLink);
  if (!driveId) {
    return res.status(400).json({ ok: false, error: 'That does not look like a Google Drive file link.' });
  }
  const value = { driveId, driveLink: String(req.body.driveLink).trim(), updatedAt: new Date().toISOString() };
  await setSetting('resume', value);
  res.json({ ok: true, resume: { driveId, updatedAt: value.updatedAt } });
});

// Admin: go back to the résumé bundled with the site.
router.delete('/resume', adminAuth, async (_req, res) => {
  await setSetting('resume', null);
  res.json({ ok: true, resume: null });
});

export default router;
