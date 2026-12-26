import { profile } from '../data/profile.js';

export default function Hero() {
  return (
    <section className="hero wrap" id="top">
      <p className="eyebrow">{profile.eyebrow}</p>
      <h1 className="hero__name">{profile.name}</h1>
      <p className="hero__role">
        {profile.title} <span>· {profile.city}</span>
      </p>
      <p className="hero__lede">{profile.lede}</p>
      <ul className="hero__links">
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <a href={profile.phoneHref}>{profile.phone}</a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </li>
      </ul>
    </section>
  );
}
