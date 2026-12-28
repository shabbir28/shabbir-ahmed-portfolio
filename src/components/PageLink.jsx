import { goTo } from '../motion/engine.js';

/* A link to a section of this page. roll: the word rolls over to a second copy of itself on hover. */
export default function PageLink({ to, roll, className, children }) {
  return (
    <a href={`#${to}`} className={className} aria-label={roll ? children : undefined} onClick={e => { e.preventDefault(); goTo(to); }}>
      {roll ? <span className="roll" aria-hidden="true"><b data-t={children}>{children}</b></span> : children}
    </a>
  );
}
