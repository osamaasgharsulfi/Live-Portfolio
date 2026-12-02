import React, { useEffect, useRef } from 'react';

// Fixed decorative backdrop: masked grid, two slow aurora glows, film grain and
// a soft spotlight that follows the cursor (pointer devices only, via CSS).
function BackgroundFX() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--cursor-x', `${event.clientX}px`);
        el.style.setProperty('--cursor-y', `${event.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="bg-fx" ref={ref} aria-hidden="true">
      <div className="bg-fx__grid" />
      <div className="bg-fx__aurora bg-fx__aurora--one" />
      <div className="bg-fx__aurora bg-fx__aurora--two" />
      <div className="bg-fx__spotlight" />
      <div className="bg-fx__grain" />
    </div>
  );
}

export default BackgroundFX;
