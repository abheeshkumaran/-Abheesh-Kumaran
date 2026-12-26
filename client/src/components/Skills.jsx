import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Skills() {
  return (
    <Section id="skills" num="04" label="Skills">
      <dl className="skills">
        {profile.skills.map((g) => (
          <div className="skill" key={g.group}>
            <dt>{g.group}</dt>
            <dd>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
