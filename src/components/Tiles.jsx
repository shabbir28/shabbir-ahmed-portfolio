import { useRef } from 'react';
import { logoOf } from '../data/technologies.js';
import useMotion from '../motion/useMotion.js';
import { clamp, easeOut, topOf, track, view } from '../motion/engine.js';
import Heading from './Heading.jsx';

/* Names with their logos; a name without one gets a small violet mark */
export function Logos({ names }) {
  return (
    <ul className="logos">
      {names.map(n => {
        const path = logoOf(n);
        return (
          <li key={n}>
            {path ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg> : <i aria-hidden="true" />}
            {n}
          </li>
        );
      })}
    </ul>
  );
}

/* A section made of tiles of different sizes. A violet light follows the mouse across all of them. */
export default function Tiles({ id, title, children }) {
  const root = useRef(null);

  const light = e => {
    if (e.pointerType === 'touch') return;
    root.current.querySelectorAll('.tile').forEach(t => {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--x', `${e.clientX - r.left}px`);
      t.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  };

  useMotion(() => view.still ? null : [...root.current.querySelectorAll('.tile')].map((tile, i) => (
    // the tiles tip up into place, neighbours one just after another
    track(() => topOf(tile), 1.04 - i % 3 * .03, .66 - i % 3 * .03, p => {
      const t = easeOut(clamp(p, 0, 1));
      tile.style.transform = t === 1 ? '' : `perspective(1200px) translate3d(0,${((1 - t) * 90).toFixed(1)}px,0) rotateX(${((1 - t) * -16).toFixed(2)}deg)`;
      tile.style.opacity = (.1 + .9 * t).toFixed(3);
    })
  )));

  return (
    <section id={id} className="tiled" ref={root} onPointerMove={light}>
      <Heading>{title}</Heading>
      <div className="tiles">{children}</div>
    </section>
  );
}
