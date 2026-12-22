'use client';

import { useEffect, useRef } from 'react';

type Props = { className?: string; children: React.ReactNode };

// Tilts the photo frame a little towards the mouse while it moves over the hero.
// --tilt-x and --tilt-y go from -1 to 1. The movement itself is in globals.css.
export function PhotoTilt({ className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const frame = ref.current;
    const area = frame?.closest('section');
    if (!frame || !area) return;

    const set = (x: number, y: number) => {
      frame.style.setProperty('--tilt-x', x.toFixed(3));
      frame.style.setProperty('--tilt-y', y.toFixed(3));
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = area.getBoundingClientRect();
      set(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1
      );
    };
    const onLeave = () => set(0, 0);

    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <figure ref={ref} className={`photo-tilt ${className}`}>
      {children}
    </figure>
  );
}
