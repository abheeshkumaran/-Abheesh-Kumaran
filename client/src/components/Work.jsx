import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Work() {
  return (
    <Section id="work" num="05" label="Work">
      <ol className="work">
        {profile.projects.map((p) => (
          <li className="work__item" key={p.title}>
            <h3>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noreferrer">
                  {p.title} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                p.title
              )}
            </h3>
            <p>{p.text}</p>
            <p className="work__meta">{p.meta}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
