import { useCallback, useRef } from 'react';
import { useScrollFrame } from '../hooks/useScroll.js';

export default function ScrollProgress() {
  const bar = useRef(null);

  const update = useCallback(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  }, []);

  useScrollFrame(update);

  return <div className="scroll-progress" ref={bar} aria-hidden="true" />;
}
