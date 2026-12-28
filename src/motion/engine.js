/* The scroll engine. One clock moves the page (Lenis) and tells every section how far it has been scrolled.
   Sections hand in "parts":
     measure()   read sizes and positions; called on load and on resize, never while scrolling
     scroll(y)   draw the section for this scroll position
     frame(dy, seconds)   called on every frame, with the distance scrolled and the time since the last one
     idle(y)     called when scrolling has stopped
   Positions are read again whenever scrolling stops, so nothing can stay hidden because the page changed size.
   Everything is drawn from the scroll position, so it runs backwards when the visitor scrolls up. */
import Lenis from 'lenis';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = t => t * t * t * (t * (t * 6 - 15) + 10);
export const easeOut = t => 1 - Math.pow(1 - t, 3);

/* still: the visitor has asked their system for less motion */
export const view = { W: 0, H: 0, down: true, still: matchMedia('(prefers-reduced-motion: reduce)').matches };

/* the same conditions are used in styles.css */
export const landscapePhone = matchMedia('(orientation:landscape) and (max-height:519px)');
export const stacked = matchMedia('(max-width:820px), (max-aspect-ratio:1/1), (max-height:519px)');
export const pinned = matchMedia('(min-width:821px) and (min-height:520px) and (prefers-reduced-motion:no-preference)');

const parts = new Set();
let lenis = null;
let stale = true;

export const addPart = part => {
  parts.add(part);
  stale = true;
  return () => parts.delete(part);
};

/* Distance from the top of the page. Ignores transforms, so an animation never disturbs its own measurement. */
export const topOf = element => {
  let y = 0;
  for (let e = element; e; e = e.offsetParent) y += e.offsetTop;
  return y;
};

/* A part that runs from 0 to 1 while something climbs the screen.
   from and to are heights on the screen: 1 is the bottom edge, 0 is the top. */
export const track = (top, from, to, draw) => {
  let at = 0, last = -1;
  return {
    measure() { at = top(); last = -1; },
    scroll(y) {
      const p = clamp((view.H * from - (at - y)) / (view.H * (from - to)), 0, 1);
      if (p !== last) { last = p; draw(p); }
    },
  };
};

/* Slides an element in from x, y while it fades in */
export const slide = (e, x, y, p) => {
  e.style.transform = `translate3d(${(x * (1 - p)).toFixed(1)}px,${(y * (1 - p)).toFixed(1)}px,0)`;
  e.style.opacity = p.toFixed(3);
};

/* Raises letters one after another. spread is how far apart they start, height how far below they wait, in percent. */
export const raise = (letters, p, spread = 1, height = 112) => letters.forEach((l, k) => {
  const t = clamp(p * (1 + spread) - spread * k / letters.length, 0, 1);
  l.style.transform = `translate3d(0,${((1 - easeOut(t)) * height).toFixed(1)}%,0)`;
});

export const pageEnd = () => document.documentElement.scrollHeight - view.H;

export const glide = (y, options) => lenis
  ? lenis.scrollTo(y, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4), ...options })
  : window.scrollTo(0, y);

/* Stops the page from scrolling while a dialog is open */
export function holdPage(held) {
  const page = document.documentElement;
  // keeps the room of a visible scrollbar, so that nothing shifts when it goes
  page.style.scrollbarGutter = held && innerWidth > page.clientWidth ? 'stable' : '';
  page.classList.toggle('held', held);
  if (held) lenis?.stop(); else lenis?.start();
}

export const touching = () => !lenis || lenis.isTouching;

/* Places that links can go to. A section may register its own, otherwise its top edge is used. */
const places = { top: () => 0, contact: pageEnd };
export const addPlace = (name, y) => { places[name] = y; };
export const goTo = name => {
  if (name === 'contact') document.getElementById(name)?.focus({ preventScroll: true });
  return glide(places[name] ? places[name]() : topOf(document.getElementById(name)));
};

export function start(content) {
  lenis = view.still ? null : new Lenis({ lerp: .1, wheelMultiplier: 1, smoothWheel: true });
  let was = -1, before = 0, clock = 0, timer, request;

  const measure = () => {
    stale = false;
    view.W = document.documentElement.clientWidth;
    view.H = window.innerHeight;
    parts.forEach(p => p.measure?.());
    parts.forEach(p => p.scroll?.(window.scrollY));
  };
  const remeasure = () => { stale = true; };

  const frame = time => {
    lenis?.raf(time);
    if (stale) measure();
    const y = window.scrollY, dy = was < 0 ? 0 : y - was;
    const seconds = Math.min(.05, clock ? (time - clock) / 1000 : 0); // a tab that was in the background does not jump
    clock = time;
    parts.forEach(p => p.frame?.(dy, seconds));
    if (y !== was) {
      if (Math.abs(y - before) > 2) { view.down = y > before; before = y; }
      was = y;
      parts.forEach(p => p.scroll?.(y));
      clearTimeout(timer);
      timer = setTimeout(() => { stale = true; parts.forEach(p => p.idle?.(window.scrollY)); }, 120);
    }
    request = requestAnimationFrame(frame);
  };

  measure();
  request = requestAnimationFrame(frame);
  window.addEventListener('resize', remeasure);
  document.fonts.ready.then(remeasure);
  const watcher = new ResizeObserver(remeasure);
  watcher.observe(content);

  return () => {
    cancelAnimationFrame(request);
    clearTimeout(timer);
    window.removeEventListener('resize', remeasure);
    watcher.disconnect();
    lenis?.destroy();
    lenis = null;
  };
}
