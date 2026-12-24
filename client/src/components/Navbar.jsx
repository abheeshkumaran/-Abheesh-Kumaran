import { useCallback, useRef, useState } from 'react';
import { useActiveSection, useScrollFrame } from '../hooks/useScroll.js';
import { RESUME_FILENAME } from '../utils/resume.js';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
const IDS = LINKS.map((l) => l.id);

export default function Navbar({ profile, resume, onAdmin }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const active = useActiveSection(IDS);

  const onScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 20);
    setHidden(y > 400 && y > lastY.current + 4);
    if (y < lastY.current - 4 || y <= 400) setHidden(false);
    lastY.current = y;
  }, []);
  useScrollFrame(onScroll);

  const close = () => setOpen(false);

  return (
    <header
      className={`nav ${scrolled ? 'nav--scrolled' : ''} ${hidden && !open ? 'nav--hidden' : ''} ${open ? 'nav--open' : ''}`}
    >
      <div className="container nav__inner">
        <a
          href="#top"
          className="nav__brand"
          onClick={close}
          onDoubleClick={(e) => {
            e.preventDefault();
            window.getSelection()?.removeAllRanges();
            onAdmin();
          }}
        >
          <span className="nav__mark">AK</span>
          <span className="nav__name">{profile.name}</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={close} className={active === l.id ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
          <a href={resume.download} className="btn btn--small" download={RESUME_FILENAME} onClick={close}>
            Résumé
          </a>
        </nav>

        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
