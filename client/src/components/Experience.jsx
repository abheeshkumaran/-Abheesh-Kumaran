import { useCallback, useRef } from 'react';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import { useScrollFrame } from '../hooks/useScroll.js';

export default function Experience({ profile }) {
  const listRef = useRef(null);

  // The timeline line draws itself as the list scrolls past the middle of the screen.
  const update = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mid = window.innerHeight * 0.6;
    const p = Math.max(0, Math.min(1, (mid - rect.top) / rect.height));
    el.style.setProperty('--progress', p.toFixed(4));
  }, []);
  useScrollFrame(update);

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeader index="02" label="Experience" title="Where I have worked." />

        <ol className="timeline" ref={listRef}>
          {profile.experience.map((job) => (
            <li key={job.company} className="timeline__item">
              <Reveal variant="fade" className="timeline__dot-wrap">
                <span className={`timeline__dot ${job.current ? 'is-current' : ''}`} />
              </Reveal>
              <Reveal variant="left" className="timeline__period">
                {job.period}
                {job.current && <span className="badge">Current</span>}
              </Reveal>
              <Reveal delay={80} className="timeline__body">
                <h3>{job.role}</h3>
                <p className="timeline__company">{job.company}</p>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="subhead">
          <h3>Internships</h3>
        </Reveal>
        <div className="internships">
          {profile.internships.map((it, i) => (
            <Reveal key={it.company} delay={i * 120} className="card">
              <p className="card__meta">{it.period}</p>
              <h4>{it.role}</h4>
              <p className="card__company">{it.company}</p>
              <p>{it.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
