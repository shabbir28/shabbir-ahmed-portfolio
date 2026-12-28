import { Fragment, useRef } from 'react';
import useMotion from '../motion/useMotion.js';
import { raise, topOf, track, view } from '../motion/engine.js';

/* A section heading whose letters rise out of the line as it scrolls into view.
   top: optional, for a heading inside a part of the page that is held in place.
   manual: the section moves the letters itself. */
export default function Heading({ children, top, manual }) {
  const ref = useRef(null);

  useMotion(() => {
    if (view.still || manual) return null;
    const letters = [...ref.current.querySelectorAll('i')];
    return track(() => (top ?? topOf)(ref.current), 1, .55, p => raise(letters, p));
  });

  return (
    <h2 ref={ref} className="split" aria-label={children}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span aria-hidden="true">{[...word].map((letter, k) => <i key={k}>{letter}</i>)}</span>
        </Fragment>
      ))}
    </h2>
  );
}
