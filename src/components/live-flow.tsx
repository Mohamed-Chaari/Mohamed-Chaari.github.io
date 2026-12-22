'use client';

import { useEffect, useRef, useState } from 'react';

// Wraps a data path. When it scrolls into view, the steps light up one after the other.
// The animation itself is in globals.css (flow-step and flow-box).
export function LiveFlow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLive(true);
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-live={live || undefined}>
      {children}
    </div>
  );
}
