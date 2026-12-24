import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';

export default function Education({ profile }) {
  const { education, languages } = profile;
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeader index="05" label="Education" title="Background." />

        <div className="edu">
          <Reveal className="edu__block">
            <p className="card__meta">{education.period}</p>
            <h3>{education.title}</h3>
            <p className="card__company">{education.place}</p>
          </Reveal>
          <Reveal delay={120} className="edu__block">
            <p className="card__meta">Languages</p>
            <ul className="edu__langs">
              {languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
