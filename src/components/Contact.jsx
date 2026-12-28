import { useRef, useState } from 'react';
import { contact, person } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { clamp, easeOut, pageEnd, raise, slide, view } from '../motion/engine.js';
import Heading from './Heading.jsx';
import PageLink from './PageLink.jsx';

/* The last screen. It waits behind the page, which lifts off it. */
export default function Contact() {
  const root = useRef(null), address = useRef(null);
  const [copyLabel, setCopyLabel] = useState('Copy email');

  useMotion(() => {
    if (view.still) return null;
    const el = root.current, letters = [...el.querySelectorAll('h2 i')], ask = el.querySelector('.ask');
    const columns = [...el.querySelector('footer').children];
    let from = 0, last = -1;
    return {
      measure() { from = pageEnd() - view.H; last = -1; },
      scroll(y) {
        const q = clamp((y - from) / view.H, 0, 1);
        if (q === last) return;
        last = q;
        // on a small screen the heading arrives early, on a big one it is uncovered last
        const p = view.W <= 820 ? clamp((q - .15) / .6, 0, 1) : clamp((q - .42) / .56, 0, 1);
        raise(letters, p, 1.4);
        slide(ask, -view.W * .2, 0, easeOut(p));
        columns.forEach((c, k) => slide(c, 0, 90 + k * 50, easeOut(clamp((q - .1 - k * .06) / .6, 0, 1))));
      },
    };
  });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopyLabel('Email copied');
    } catch {
      getSelection().selectAllChildren(address.current);
      setCopyLabel('Email selected');
    }
    setTimeout(() => setCopyLabel('Copy email'), 2200);
  };

  return (
    <section className="end" id="contact" ref={root}>
      <p className="ask">{contact.question}</p>
      <Heading manual>{contact.title}</Heading>
      <footer>
        <div className="mail">
          <h3>Email</h3>
          <a className="cap" href={`mailto:${person.email}`} ref={address}>{person.email}</a>
          <button type="button" onClick={copy}>{copyLabel}</button>
        </div>
        <div>
          <h3>Profiles</h3>
          <ul>{person.profiles.map(p => <li key={p.label}><a href={p.url} target="_blank" rel="noopener">{p.label}</a></li>)}</ul>
        </div>
        <div>
          <h3>On this page</h3>
          <ul className="two">
            <li><PageLink to="work">Work</PageLink></li>
            <li><PageLink to="experience">Experience</PageLink></li>
            <li><PageLink to="skills">Skills</PageLink></li>
            <li><PageLink to="services">Services</PageLink></li>
            <li><PageLink to="top">Back to top</PageLink></li>
          </ul>
        </div>
      </footer>
    </section>
  );
}
