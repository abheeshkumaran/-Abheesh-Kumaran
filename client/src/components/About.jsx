import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function About() {
  return (
    <Section id="about" num="01" label="About">
      {profile.about.map((p, i) => (
        <p key={i} className={i === 0 ? 'lead' : ''}>
          {p}
        </p>
      ))}
    </Section>
  );
}
