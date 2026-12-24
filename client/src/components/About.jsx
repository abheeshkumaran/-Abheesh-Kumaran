import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import Counter from './Counter.jsx';

export default function About({ profile }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeader index="01" label="About" title="Between the client and the build." />

        <div className="about">
          <div className="about__text">
            {profile.about.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 120} className={i === 0 ? 'lead' : ''}>
                {p}
              </Reveal>
            ))}
          </div>

          <div className="stats">
            {profile.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100} className="stat">
                <div className="stat__value">
                  <Counter to={Number(s.value)} />
                  {s.suffix && <span className="stat__suffix">{s.suffix}</span>}
                </div>
                <div className="stat__label">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="strengths">
          {profile.strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className="strength">
              <span className="strength__num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
