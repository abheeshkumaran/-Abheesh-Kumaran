import { useCallback, useRef } from 'react';
import { prefersReducedMotion, useScrollFrame } from '../hooks/useScroll.js';

/** A row of words that slides sideways as the page scrolls. */
export default function Band({ items }) {
  const ref = useRef(null);
  const trackRef = useRef(null);

  const update = useCallback(() => {
    if (prefersReducedMotion() || !ref.current || !trackRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const clamped = Math.max(0, Math.min(1, progress));
    trackRef.current.style.transform = `translate3d(${-clamped * 30}%, 0, 0)`;
  }, []);
  useScrollFrame(update);

  const row = [...items, ...items];

  return (
    <div className="band" ref={ref} aria-hidden="true">
      <div className="band__track" ref={trackRef}>
        {row.map((t, i) => (
          <span key={i} className="band__item">
            {t}
            <span className="band__sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
