import { useCallback, useRef } from 'react';
import { prefersReducedMotion, useScrollFrame } from '../hooks/useScroll.js';
import { RESUME_FILENAME } from '../utils/resume.js';

export default function Hero({ profile, resume }) {
  const nameRef = useRef(null);
  const metaRef = useRef(null);

  // Gentle parallax: the name drifts slower than the page and fades as you scroll away.
  const update = useCallback(() => {
    if (prefersReducedMotion()) return;
    const y = Math.min(window.scrollY, window.innerHeight);
    const p = y / window.innerHeight;
    if (nameRef.current) {
      nameRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      nameRef.current.style.opacity = String(1 - p * 0.9);
    }
    if (metaRef.current) {
      metaRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
      metaRef.current.style.opacity = String(1 - p * 1.3);
    }
  }, []);
  useScrollFrame(update);

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <h1 className="hero__name" ref={nameRef}>
          <span className="line"><span className="load-up" style={{ '--d': '200ms' }}>{profile.firstName}</span></span>
          <span className="line"><span className="load-up italic" style={{ '--d': '320ms' }}>{profile.lastName}</span></span>
        </h1>

        <div className="hero__meta" ref={metaRef}>
          <ul className="hero__roles load-in" style={{ '--d': '550ms' }}>
            {profile.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="hero__intro load-in" style={{ '--d': '650ms' }}>{profile.intro}</p>
          <div className="hero__actions load-in" style={{ '--d': '750ms' }}>
            <a href="#contact" className="btn btn--solid">Get in touch</a>
            <a href={resume.download} className="btn" download={RESUME_FILENAME}>Download résumé</a>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll load-in" style={{ '--d': '1000ms' }} aria-label="Scroll to About">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
