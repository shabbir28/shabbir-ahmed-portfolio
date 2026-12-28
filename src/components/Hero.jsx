import { useRef } from 'react';
import { hero, person } from '../data/content.js';
import useMotion from '../motion/useMotion.js';
import { clamp, landscapePhone, raise, stacked, view } from '../motion/engine.js';
import PageLink from './PageLink.jsx';

const RATIO = 818 / 1041; // width to height of the figure itself, without the glow round it
const TRAVEL = .75;       // how much scrolling the animation takes, in screens; .over in styles.css leaves the room

const label = lines => lines.join(' ');

/* Each letter knows its place, so that they can appear one after another */
function Lines({ lines, from = 0 }) {
  let n = from;
  return lines.map(line => (
    <span key={line} aria-hidden="true">{[...line].map((c, i) => <i key={i} style={{ '--n': n++ }}>{c}</i>)}</span>
  ));
}

export default function Hero() {
  const root = useRef(null);

  useMotion(() => {
    const el = root.current, $ = s => el.querySelector(s);
    const say = $('.say'), stand = $('.stand'), name = $('.name'), shade = $('.shade');
    const sides = [...say.children], letters = [...name.children];

    // how tall the figure is, and how much room is left on each side of it
    const size = {
      measure() {
        const w = el.clientWidth, h = el.clientHeight, pad = parseFloat(getComputedStyle(el).paddingLeft);
        let tall = Math.min(h * .86, w * .5);
        if (landscapePhone.matches) tall = Math.min(h - say.offsetTop, w * .43 / RATIO);
        else if (stacked.matches) tall = Math.max(0, Math.min(h - say.offsetTop - say.offsetHeight - 20, w * .98 / RATIO));
        el.style.setProperty('--fh', `${tall}px`);
        el.style.setProperty('--col', `${(w - tall * RATIO) / 2 - pad - 12}px`);
      },
    };
    if (view.still) return size;

    // the taglines part, the figure steps forward, and the name rises in front of it
    let last = -1;
    const move = {
      measure() { last = -1; },
      scroll(y) {
        const { W, H } = view;
        if (y < H * 1.9) shade.style.opacity = clamp((y - H * TRAVEL) / H, 0, 1) * .75;
        const t = clamp(y / (H * TRAVEL), 0, 1);
        if (t === last) return;
        last = t;
        const a = t * t * (3 - 2 * t), up = stacked.matches;
        // On narrow screens both titles, the bio and the link move as one block.
        const opacity = clamp(1 - t * (up ? 3 : 1.5), 0, 1);
        say.style.opacity = opacity.toFixed(3);
        say.style.visibility = opacity > 0 ? 'visible' : 'hidden';
        say.style.transform = up ? `translate3d(0,${(-a * H * .2).toFixed(1)}px,0)` : '';
        sides.forEach((s, i) => {
          s.style.transform = up ? '' : `translate3d(${((i ? 1 : -1) * a * W * .42).toFixed(1)}px,0,0)`;
        });
        stand.style.transform = `translate3d(0,${(a * H * (up ? .06 : .13)).toFixed(1)}px,0) scale(${(1 + a * .17).toFixed(4)})`;
        name.style.visibility = t > .15 ? 'visible' : 'hidden';
        raise(letters, clamp((t - .15) / .8, 0, 1), .9, 150);
      },
    };
    return [size, move];
  });

  return (
    <div className="hero" id="top" ref={root}>
      <div className="stand">
        <img className="figure" src={`${import.meta.env.BASE_URL}images/character.webp`} width="958" height="1111" alt={hero.imageAlt} />
      </div>
      <div className="name cap" aria-hidden="true">{[...person.name].map((c, i) => <i key={i}>{c}</i>)}</div>
      <nav aria-label="Main" className="cap">
        <PageLink to="top" roll className="me">{person.shortName}</PageLink>
        <PageLink to="work" roll>Work</PageLink>
        <PageLink to="experience" roll>Experience</PageLink>
        <PageLink to="skills" roll>Skills</PageLink>
        <PageLink to="services" roll>Services</PageLink>
        <PageLink to="contact" roll>Contact</PageLink>
      </nav>
      <div className="say">
        <div className="left">
          <h1 className="line" aria-label={label(hero.left.lines)}><Lines lines={hero.left.lines} /></h1>
          <p>{hero.left.text}<span> {hero.left.detail}</span>.</p>
          <div className="hero-actions">
            <PageLink to="work" className="work-cta">
              {hero.cta}
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 5 19 19M6 19H19V6" />
              </svg>
            </PageLink>
            <a className="cv-cta" href={`${import.meta.env.BASE_URL}Muhammad-Shabbir-Ahmed-CV.pdf`} download="Muhammad-Shabbir-Ahmed-CV.pdf" type="application/pdf">
              Download CV
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
              </svg>
            </a>
          </div>
        </div>
        <div className="right">
          <p className="line cap" role="img" aria-label={label(hero.right.lines)}><Lines lines={hero.right.lines} from={label(hero.left.lines).length} /></p>
          <p>{hero.right.text}</p>
        </div>
      </div>
      <div className="shade" />
    </div>
  );
}
