import { Fragment, useRef, useState } from 'react';
import { projects } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { addPlace, clamp, ease, glide, landscapePhone, mix, topOf, touching, track, view } from '../motion/engine.js';
import ProjectPicture from './ProjectPicture.jsx';

const LAST = projects.length - 1;
const REST = .34; // the share of each step for which the reel rests on a project

/* The project's name, split into letters that roll in and out */
function Name({ children }) {
  let n = 0;
  return (
    <h3 aria-label={children}>
      <span aria-hidden="true" className="words">
        {children.split(' ').map((word, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span>{[...word].map((c, k) => <i key={k}><b style={{ '--k': n++ }}>{c}</b></i>)}</span>
          </Fragment>
        ))}
      </span>
    </h3>
  );
}

/* The screen holds still while a reel of pictures rolls past, with one stop for each project */
export default function Projects() {
  const root = useRef(null);
  const place = useRef({ top: 0, run: 1 });
  const [active, setActive] = useState(0);

  // progress through the section, from 0 to the last project, before any resting
  const raw = y => clamp((y - place.current.top) / place.current.run, 0, 1) * (LAST + REST) - REST / 2;
  // the same, but it rests on each project and then rolls to the next
  const position = y => {
    const p = raw(y), i = clamp(Math.floor(p + .5), 0, LAST), d = p - i;
    const k = Math.max(0, Math.abs(d) - REST / 2) / (.5 - REST / 2);
    return clamp(i + Math.sign(d) * ease(k / 2), 0, LAST);
  };
  const stopAt = i => place.current.top + (i + REST / 2) / (LAST + REST) * place.current.run;

  useMotion(() => {
    const el = root.current, all = s => [...el.querySelectorAll(s)];
    const pin = el.querySelector('.pin'), names = el.querySelector('.names'), reel = el.querySelector('.reel');
    const cards = all('.card'), shots = all('.shot'), tints = all('.tints i');
    let card = 0;
    addPlace('work', () => stopAt(0));

    const roll = {
      measure() {
        place.current = { top: topOf(el), run: el.offsetHeight - pin.offsetHeight };
        card = cards[0].offsetWidth;
      },
      scroll(y) {
        const { W, H, still } = view, { top, run } = place.current;
        if (y < top - H * 1.1 || y > top + run + H) return;
        const pos = still ? Math.round(position(y)) : position(y), drift = still ? pos : raw(y);
        const small = W <= 820 || landscapePhone.matches, gap = small ? .74 : .69;
        cards.forEach((c, i) => {
          const d = i - pos, away = Math.abs(d), near = away < 1.6;
          c.style.visibility = near ? 'visible' : 'hidden';
          tints[i].style.opacity = Math.max(0, 1 - away * 1.25);
          if (!near) return;
          // the next picture waits small at the bottom edge, grows to the middle, then leaves small at the top
          const t = Math.min(1, away), s = mix(1, .24, Math.pow(t, .85));
          c.style.transform = `translate3d(0,${(d * gap * card).toFixed(1)}px,0) rotateX(${(clamp(d, -1, 1) * -38).toFixed(2)}deg) scale(${s.toFixed(4)})`;
          c.style.opacity = small && d < 0 ? Math.max(0, 1 - t * 2.4) : away > 1 ? Math.max(0, 1 - (away - 1) * 4) * .7 : mix(1, .7, t);
          c.style.zIndex = away < .5 ? 2 : 1;
          // the drawing inside never rests; it keeps drifting with the scroll
          shots[i].style.transform = `translate3d(${((drift - i) * -16).toFixed(2)}%,${(d * 34 + (i - drift) * 14).toFixed(2)}%,0) rotate(${(3 + d * 9).toFixed(2)}deg)`;
        });
        setActive(Math.round(pos));
      },
      // if scrolling stops between two projects, finish the move in the direction it was going
      idle(y) {
        if (view.still || touching() || y <= stopAt(0) || y >= stopAt(LAST)) return;
        const p = position(y), f = p - Math.floor(p);
        if (Math.abs(p - Math.round(p)) < .004) return;
        glide(stopAt(Math.floor(p) + (view.down ? +(f > .03) : +(f >= .97))), { duration: 1 });
      },
    };
    if (view.still) return roll;

    // the last project parts to the left and right as it leaves
    const leave = track(() => topOf(el) + el.offsetHeight - pin.offsetHeight, 0, -.95, p => {
      names.style.translate = `${(-p * view.W * .3).toFixed(1)}px 0`;
      reel.style.translate = view.W > 820 && !landscapePhone.matches ? `${(p * view.W * .25).toFixed(1)}px 0` : '';
    });
    return [roll, leave];
  });

  return (
    <section id="work" aria-label="Selected projects" ref={root} style={{ '--n': projects.length }}>
      <div className="pin">
        <div className="tints" aria-hidden="true">
          {projects.map(p => <i key={p.name} style={{ '--t': `${p.light}b0` }} />)}
        </div>
        <ul className="names">
          {projects.map((p, i) => (
            <li key={p.name} className={i === active ? 'on' : i < active ? 'gone' : undefined}>
              <Name>{p.name}</Name>
              <div className="more">
                <p>{p.text}</p>
                {p.tools && <p className="kit">{p.tools}</p>}
                {p.links.length > 0 && (
                  <div className="links">
                    {p.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noopener">{l.label}</a>)}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="reel">
          {projects.map(p => (
            <div key={p.name} className="card" style={{ background: p.colour }}>
              <div className="shot"><ProjectPicture project={p} /></div>
            </div>
          ))}
        </div>
        <div className="dots">
          {projects.map((p, i) => (
            <button key={p.name} type="button" className={i === active ? 'on' : undefined} aria-label={`Show ${p.name}`} aria-pressed={i === active} onClick={() => glide(stopAt(i))} />
          ))}
        </div>
      </div>
    </section>
  );
}
