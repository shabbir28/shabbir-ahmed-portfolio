import { useRef, useState } from 'react';
import { technologies } from '../data/technologies.js';
import useMotion from '../motion/useMotion.js';
import { clamp, topOf, view } from '../motion/engine.js';
import Heading from './Heading.jsx';

const half = Math.ceil(technologies.length / 2);
const ribbons = [technologies.slice(0, half), technologies.slice(half)];
const PACE = 62; // pixels a second when nobody is scrolling

/* Two ribbons that drift in opposite directions all the time. Scrolling pushes them along faster. */
export default function Technologies() {
  const root = useRef(null);
  const held = useRef(false);
  const [paused, setPaused] = useState(false);

  useMotion(() => {
    if (view.still) return null;
    const box = root.current, lists = [...box.querySelectorAll('.ribbon ul')];
    let top = 0, height = 0, loop = [], travelled = 0, push = 0;
    return {
      measure() {
        top = topOf(box); height = box.offsetHeight;
        // each list holds its logos twice, so after half its width it looks the same as at the start
        loop = lists.map(l => l.offsetWidth / 2);
      },
      frame(dy, seconds) {
        push += (clamp(Math.abs(dy) * 1.1, 0, 26) - push) * .1;
        if (!held.current) travelled += PACE * seconds + push;
        const y = window.scrollY;
        if (y + view.H < top || y > top + height) return;
        lists.forEach((l, i) => {
          const x = travelled % loop[i];
          l.style.transform = `translate3d(${(i ? x - loop[i] : -x).toFixed(2)}px,0,0)`;
        });
      },
    };
  });

  const toggle = () => { held.current = !paused; setPaused(!paused); };

  return (
    <section className="tech" id="tools" ref={root}>
      <div className="tech-head">
        <Heading>Technologies</Heading>
        <button type="button" className="hold" onClick={toggle}>{paused ? 'Resume movement' : 'Pause movement'}</button>
      </div>
      <div className="ribbons">
        {ribbons.map((ribbon, r) => (
          <div className="ribbon" key={r}>
            <ul>
              {[...ribbon, ...ribbon].map((t, i) => (
                <li key={i} className="cap" aria-hidden={i >= ribbon.length || undefined}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.path} /></svg>{t.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
