import { useEffect, useRef } from 'react';

/* Counts to 100 in one second, or stops early if the visitor starts to scroll */
export default function Loader({ onDone }) {
  const ref = useRef(null);

  useEffect(() => {
    const began = performance.now();
    let request;
    const tick = () => {
      const t = Math.min(1, (performance.now() - began) / 1000);
      ref.current.textContent = String(Math.round(t * 100)).padStart(3, '0');
      if (t < 1 && window.scrollY < 40) request = requestAnimationFrame(tick);
      else onDone();
    };
    tick();
    return () => cancelAnimationFrame(request);
  }, []);

  return <div id="count" className="cap" aria-hidden="true" ref={ref} />;
}
