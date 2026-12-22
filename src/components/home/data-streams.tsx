'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { startStreams } from '@/lib/streams';

type Place = 'hero' | 'contact';

// Where the streams meet: behind the photo in the hero, on the right in the contact band.
const meetingPoint = {
  hero: (width: number, height: number) =>
    width >= 1024
      ? { x: width / 2 + 352, y: height / 2 }
      : { x: Math.max(80, width / 2 - 304), y: 104 },
  contact: (width: number, height: number) => ({
    x: width * 0.72,
    y: height / 2
  })
};

// The moving background. The drawing code is in src/lib/streams.ts.
export function DataStreams({ place }: { place: Place }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animation = useRef<ReturnType<typeof startStreams> | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    const started = startStreams(canvasRef.current, {
      meet: meetingPoint[place],
      isPaused: () => pausedRef.current
    });
    animation.current = started;
    return started.stop;
  }, [place]);

  function toggle() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    animation.current?.update();
  }

  const Icon = paused ? Play : Pause;
  const size = place === 'hero' ? 'h-60 lg:h-full' : 'h-full';

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 block w-full ${size} ${place === 'hero' ? 'text-muted-foreground' : 'text-white opacity-50'}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'Play background' : 'Pause background'}
        className="absolute right-3 bottom-3 z-10 inline-flex size-11 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 motion-reduce:hidden"
      >
        <Icon className="size-4" aria-hidden />
      </button>
    </>
  );
}
