import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="foot wrap">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>
        {profile.title}, {profile.city}
      </span>
      <a href="#top" className="foot__spacer">
        Back to top ↑
      </a>
    </footer>
  );
}
