import { useLayoutEffect } from 'react';
import { addPart } from './engine.js';

/* Registers a section's animations when it mounts and removes them when it unmounts.
   setup returns one part or a list of parts; see engine.js. */
export default function useMotion(setup) {
  useLayoutEffect(() => {
    const remove = [setup()].flat().filter(Boolean).map(addPart);
    return () => remove.forEach(r => r());
  }, []);
}
