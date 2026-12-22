'use client';

import { useEffect, useRef, useState } from 'react';

const DURATION = 1600; // Milliseconds.

// Counts from 0 to a number such as '42,000' the first time it is on screen.
// Without JavaScript, or with reduced motion, the final number is simply there.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const target = Number(value.replaceAll(',', ''));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!ref.current || Number.isNaN(target) || reduced.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const done = Math.min(1, Math.max(0, now - start) / DURATION);
        const eased = 1 - (1 - done) ** 3;
        setShown(Math.round(target * eased).toLocaleString('en-US'));
        if (done < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  // The invisible copy keeps the width fixed. Screen readers get the final number.
  return (
    <span ref={ref} className="inline-grid">
      <span className="sr-only">{value}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span aria-hidden className="col-start-1 row-start-1">
        {shown}
      </span>
    </span>
  );
}
