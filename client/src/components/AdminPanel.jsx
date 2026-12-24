import { useEffect, useState } from 'react';
import { adminLogin, resetResume, saveResume } from '../services/api.js';
import { parseDriveId, resumeLinks, RESUME_FILENAME } from '../utils/resume.js';

const KEY = 'ak_admin';

export default function AdminPanel({ resumeId, onResumeChange, onClose }) {
  const [password, setPassword] = useState(() => sessionStorage.getItem(KEY) || '');
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(!!sessionStorage.getItem(KEY));
  const [link, setLink] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  // Close on Escape and stop the page behind from scrolling.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Re-use the password from this browser session if there is one.
  useEffect(() => {
    if (!checking) return;
    adminLogin(password).then((r) => {
      if (r.ok) setAuthed(true);
      else sessionStorage.removeItem(KEY);
      setChecking(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (e) => {
    e.preventDefault();
    setBusy(true);
    const r = await adminLogin(password);
    setBusy(false);
    if (r.ok) {
      sessionStorage.setItem(KEY, password);
      setAuthed(true);
      setMsg({ type: '', text: '' });
    } else {
      setMsg({ type: 'error', text: r.error || 'Login failed.' });
    }
  };

  const logout = () => {
    sessionStorage.removeItem(KEY);
    setPassword('');
    setAuthed(false);
  };

  const pastedId = parseDriveId(link);
  const previewId = pastedId || resumeId;
  const current = resumeLinks(previewId);

  const save = async (e) => {
    e.preventDefault();
    if (!pastedId) {
      setMsg({ type: 'error', text: 'Paste a Google Drive file link, e.g. https://drive.google.com/file/d/…/view' });
      return;
    }
    setBusy(true);
    const r = await saveResume(password, link);
    setBusy(false);
    if (r.ok) {
      onResumeChange(r.resume?.driveId || null);
      setLink('');
      setMsg({ type: 'done', text: 'Résumé updated. Every “Résumé” button on the site now uses this file.' });
    } else {
      setMsg({ type: 'error', text: r.error || 'Could not save.' });
    }
  };

  const reset = async () => {
    setBusy(true);
    const r = await resetResume(password);
    setBusy(false);
    if (r.ok) {
      onResumeChange(null);
      setMsg({ type: 'done', text: 'Switched back to the résumé bundled with the site.' });
    } else {
      setMsg({ type: 'error', text: r.error || 'Could not reset.' });
    }
  };

  return (
    <div className="admin" role="dialog" aria-modal="true" aria-label="Admin panel" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`admin__panel ${authed ? 'admin__panel--wide' : ''}`}>
        <header className="admin__head">
          <h2>Admin</h2>
          <div className="admin__head-actions">
            {authed && (
              <button className="admin__text-btn" onClick={logout}>
                Log out
              </button>
            )}
            <button className="admin__close" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>
        </header>

        {checking ? (
          <p className="admin__note">Checking…</p>
        ) : !authed ? (
          <form className="admin__login" onSubmit={login}>
            <label className="field">
              <span>Password</span>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus required />
            </label>
            <button className="btn btn--solid" disabled={busy}>
              {busy ? 'Checking…' : 'Log in'}
            </button>
            {msg.text && <p className={`form__status form__status--${msg.type}`}>{msg.text}</p>}
          </form>
        ) : (
          <div className="admin__body">
            <div className="admin__preview">
              <div className="admin__preview-bar">
                <span>
                  {pastedId ? 'Preview of the pasted link (not saved yet)' : current.source === 'drive' ? 'Current résumé · Google Drive' : 'Current résumé · bundled PDF'}
                </span>
                <a className="admin__text-btn" href={current.download} download={RESUME_FILENAME}>
                  Download
                </a>
              </div>
              <iframe key={current.preview} src={current.preview} title="Résumé preview" />
            </div>

            <form className="admin__side" onSubmit={save}>
              <h3>Replace résumé</h3>
              <p className="admin__note">
                Upload the PDF to Google Drive, set sharing to <strong>Anyone with the link</strong>, then paste the link
                here.
              </p>
              <label className="field">
                <span>Google Drive link</span>
                <input
                  value={link}
                  onChange={(e) => {
                    setLink(e.target.value);
                    setMsg({ type: '', text: '' });
                  }}
                  placeholder="https://drive.google.com/file/d/…/view"
                />
              </label>
              {link && !pastedId && <p className="form__status form__status--error">Not a Drive file link yet.</p>}
              <div className="admin__actions">
                <button className="btn btn--solid" disabled={busy || !pastedId}>
                  {busy ? 'Saving…' : 'Save résumé'}
                </button>
                {resumeId && (
                  <button type="button" className="btn" onClick={reset} disabled={busy}>
                    Use bundled PDF
                  </button>
                )}
              </div>
              {msg.text && <p className={`form__status form__status--${msg.type}`}>{msg.text}</p>}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
