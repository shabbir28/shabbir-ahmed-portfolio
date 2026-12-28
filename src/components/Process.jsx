import { useRef } from 'react';
import { approach } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { clamp, easeOut, topOf, track, view } from '../motion/engine.js';
import Heading from './Heading.jsx';

export default function Process() {
  const root = useRef(null);
  const lines = approach.tagline.map(line => line.split(' '));

  useMotion(() => {
    const lit = root.current.querySelector('#lit'), list = root.current.querySelector('.stages');
    const letters = [...lit.querySelectorAll('i')], stages = [...list.children];
    if (view.still) { stages.forEach(s => s.style.setProperty('--f', 1)); return null; }

    // the tagline lights up word by word
    const at = {}, shown = [];
    const light = {
      measure() { at.top = topOf(lit); at.h = lit.offsetHeight; },
      scroll(y) {
        const p = (view.H * .84 - (at.top - y)) / (view.H * .36 + at.h) * (letters.length + 4);
        letters.forEach((w, i) => {
          const o = Math.round(clamp((p - i) / 4, .14, 1) * 50) / 50;
          if (o !== shown[i]) { shown[i] = o; w.style.opacity = o; }
        });
      },
    };
    // the line above the stages fills from left to right
    let filled = -1;
    const line = {
      measure() { at.list = topOf(list); at.listH = list.offsetHeight; },
      scroll(y) {
        const f = clamp((view.H * .88 - (at.list - y)) / (view.H * .3 + at.listH * .5), 0, 1) * stages.length;
        if (f === filled) return;
        filled = f;
        stages.forEach((s, i) => s.style.setProperty('--f', clamp(f - i, 0, 1).toFixed(3)));
      },
    };
    // and the stages come up one after another
    const climb = stages.map((s, i) => track(() => topOf(s), 1.02 - i * .025, .74 - i * .025, p => {
      s.firstElementChild.style.transform = `translate3d(0,${((1 - easeOut(p)) * 52).toFixed(1)}px,0)`;
      s.lastElementChild.style.transform = `translate3d(0,${((1 - easeOut(p)) * 74).toFixed(1)}px,0)`;
    }));
    return [light, line, ...climb];
  });

  return (
    <section className="intro-text" ref={root}>
      <Heading>{approach.title}</Heading>
      <p id="lit">
        {lines.map((words, l) => (
          <span key={l} className={l === lines.length - 1 ? 'accent' : undefined}>
            {words.map((word, i) => <i key={i}>{word}{' '}</i>)}
          </span>
        ))}
      </p>
      <ol className="stages">
        {approach.stages.map((stage, i) => (
          <li key={stage.name}>
            <h3><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{stage.name}</h3>
            <p>{stage.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
