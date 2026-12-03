import { useEffect, useRef } from 'react';
import { mountDemo } from '../demos/engine.js';
import { STAGES } from '../demos/stages.jsx';

/* An animated example. React renders its stage once; the scene in engine.js then plays it
   while it is on screen. The stage has no React state, so React never re-renders under the scene. */
export default function Demo({ name, className, label, ex }) {
  const ref = useRef(null);
  useEffect(() => mountDemo(ref.current, name), [name]);
  const Stage = STAGES[name];
  return (
    <div ref={ref} className={`demo ${className}`} role="img" aria-label={label}>
      <span className="ex">{ex}</span>
      <Stage />
    </div>
  );
}
