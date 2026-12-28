import { useRef, useState } from 'react';
import { contact, person } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { clamp, easeOut, pageEnd, raise, slide, view } from '../motion/engine.js';
import ContactForm from './ContactForm.jsx';
import Heading from './Heading.jsx';
import PageLink from './PageLink.jsx';

/* The last screen. It waits behind the page, which lifts off it. */
export default function Contact() {
  const root = useRef(null);
  const [writing, setWriting] = useState(false);

  // Rotation can move the footer while the dialog keeps the page locked.
  const closeForm = () => {
    setWriting(false);
    const button = root.current.querySelector('.mail button').getBoundingClientRect();
    if (button.top < 0 || button.bottom > window.innerHeight) {
      root.current.scrollIntoView({ block: 'end', behavior: 'instant' });
    }
  };

  useMotion(() => {
    if (view.still) return null;
    const el = root.current, letters = [...el.querySelectorAll('h2 i')], ask = el.querySelector('.ask');
    const columns = [...el.querySelector('footer').children];
    let from = 0, last = -1;
    return {
      measure() { from = pageEnd() - Math.max(view.H, el.offsetHeight); last = -1; },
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

  return (
    <section className="end" id="contact" ref={root} tabIndex={-1} aria-label="Get in touch">
      <p className="ask">{contact.question}</p>
      <Heading manual>{contact.title}</Heading>
      <footer>
        <div className="mail">
          <h3>Email</h3>
          <a className="cap" href={`mailto:${person.email}`}>{person.email}</a>
          <button type="button" className="pill" aria-haspopup="dialog" onClick={() => setWriting(true)}>
            {contact.button}
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 19 19 5M6 5H19V18" />
            </svg>
          </button>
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
      <ContactForm open={writing} onClose={closeForm} />
    </section>
  );
}
