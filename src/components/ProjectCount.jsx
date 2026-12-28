import { useRef } from 'react';
import { projectCount } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { clamp, easeOut, mix, topOf, track, view } from '../motion/engine.js';
import Heading from './Heading.jsx';

/* The outlined word that crosses the screen, then a counter that rolls up to the number of projects */
export default function ProjectCount() {
  const band = useRef(null), root = useRef(null);
  const [tens, ones] = String(projectCount.number).padStart(2, '0');
  // each wheel lists the digits it rolls past; the second one goes round once more than the first
  const wheels = [
    Array.from({ length: +tens + 1 }, (_, i) => i),
    Array.from({ length: +ones + 11 }, (_, i) => i % 10),
  ];

  useMotion(() => {
    if (view.still) return null;
    const box = band.current, word = box.firstElementChild;
    const count = root.current.querySelector('.num'), beside = count.nextElementSibling, text = beside.lastElementChild;
    const digits = [...count.querySelectorAll('b')];
    let top = 0, h = 0;
    return [
      {
        measure() { top = topOf(box); h = box.offsetHeight; },
        scroll(y) {
          const p = clamp((view.H - (top - y)) / (view.H + h), 0, 1);
          word.style.transform = `translate3d(${(-p * view.W * 1.1).toFixed(1)}px,0,0)`;
        },
      },
      track(() => topOf(count), 1, .25, p => {
        count.style.transform = `scale(${mix(.35, 1, easeOut(p)).toFixed(4)})`;
        digits.forEach((d, i) => { d.style.transform = `translateY(${(-.8 * (wheels[i].length - 1) * easeOut(p)).toFixed(3)}em)`; });
      }),
      track(() => topOf(text), 1, .72, p => {
        text.style.transform = `translate3d(${(view.W * .2 * (1 - easeOut(p))).toFixed(1)}px,0,0)`;
        text.style.opacity = p.toFixed(3);
      }),
      // the number and its caption part as they leave
      track(() => topOf(count), .24, -.7, p => {
        count.style.translate = `${(-p * view.W * .3).toFixed(1)}px 0`;
        beside.style.translate = `${(p * view.W * .3).toFixed(1)}px 0`;
      }),
    ];
  });

  return (
    <>
      <div className="band cap" aria-hidden="true" ref={band}>
        <div>{Array(4).fill(projectCount.title).join('  ')}</div>
      </div>
      <section className="many" id="many" ref={root}>
        <p className="cap num" role="img" aria-label={`${projectCount.number}+`}>
          {wheels.map((digits, i) => (
            <span key={i}><b style={{ '--d': digits.length - 1 }}>{digits.map((d, k) => <s key={k}>{d}</s>)}</b></span>
          ))}
          <span>+</span>
        </p>
        <div><Heading>{projectCount.title}</Heading><p>{projectCount.text}</p></div>
      </section>
    </>
  );
}
