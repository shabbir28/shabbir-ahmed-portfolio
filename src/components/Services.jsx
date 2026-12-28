import { useRef, useState } from 'react';
import { services } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { clamp, easeOut, glide, pinned, slide, topOf, track, view } from '../motion/engine.js';
import Heading from './Heading.jsx';

/* On a big screen the list is held in place and opens row by row as you scroll. Anywhere else, press a row. */
export default function Services() {
  const root = useRef(null), holder = useRef(null);
  const [open, setOpen] = useState(0);

  // where something in the held list sits before the list starts to stick
  const topInside = e => pinned.matches ? topOf(root.current) + topOf(e) - topOf(holder.current) : topOf(e);

  useMotion(() => {
    if (view.still) return null;
    const rows = [...root.current.querySelectorAll('.row')], shown = [];
    let top = 0, run = 1;
    return [
      {
        measure() { top = topOf(root.current); run = root.current.offsetHeight - view.H; shown.length = 0; },
        scroll(y) {
          if (!pinned.matches || y < top - view.H || y > top + run + view.H) return;
          const through = clamp((y - top) / run, 0, 1) * rows.length;
          setOpen(clamp(Math.floor(through), 0, rows.length - 1));
          // the open row lights up from left to right, and its line shows how far you are
          rows.forEach((row, i) => {
            const q = clamp(through - i, 0, 1);
            if (q === shown[i]) return;
            shown[i] = q;
            row.style.setProperty('--q', q.toFixed(3));
            row.style.setProperty('--p', (.35 + .65 * q).toFixed(3));
            row.querySelector('h3 span').style.translate = `${(Math.sin(q * Math.PI) * view.W * .05).toFixed(1)}px 0`;
          });
        },
      },
      // rows come in from the left and the right by turns
      ...rows.map((row, i) => track(() => topInside(row), 1.12, .7, p => slide(row, (i % 2 ? 1 : -1) * view.W * .4, 0, easeOut(p)))),
    ];
  });

  const press = i => {
    if (!pinned.matches) { setOpen(open === i ? -1 : i); return; }
    const el = root.current;
    glide(topOf(el) + (el.offsetHeight - view.H) * (i + .5) / services.length);
  };

  return (
    <section id="services" ref={root}>
      <div className="hold-list" ref={holder}>
        <Heading top={topInside}>Services</Heading>
        <div className="rows">
          {services.map((s, i) => (
            <div key={s.name} className={i === open ? 'row open' : 'row'}>
              <h3>
                <button type="button" aria-expanded={i === open} aria-controls={`service-${i}`} onClick={() => press(i)}>
                  <span>{s.name}</span>
                  <svg viewBox="0 0 32 32" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M1 16h30" /><path className="v" d="M16 1v30" /></svg>
                </button>
              </h3>
              <div className="fold" id={`service-${i}`}>
                <div>
                  <p>{s.text}</p>
                  <ul className="chips">{s.tools.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
