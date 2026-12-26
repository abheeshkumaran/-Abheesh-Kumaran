import { profile } from '../data/profile.js';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="wrap topbar__in">
        <a className="brand" href="#top">
          <span className="brand__mark">AK</span>
          <span>{profile.name}</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
