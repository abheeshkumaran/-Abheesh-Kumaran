import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';

export default function Skills({ profile }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeader index="03" label="Skills" title="What I bring to a team." />

        <div className="skills">
          {profile.skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 80} className="skills__row">
              <h3 className="skills__group">{g.group}</h3>
              <ul className="skills__list">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
