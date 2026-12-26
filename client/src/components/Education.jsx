import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Education() {
  const { education, languages } = profile;
  return (
    <Section id="education" num="06" label="Education">
      <div className="edu">
        <div className="edu__block">
          <p className="job__when">{education.period}</p>
          <h3>{education.title}</h3>
          <p>{education.place}</p>
        </div>
        <div className="edu__block">
          <p className="job__when">Languages</p>
          <ul className="langs">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
