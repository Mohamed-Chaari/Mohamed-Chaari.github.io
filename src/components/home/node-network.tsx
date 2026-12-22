'use client';

import { useEffect, useRef } from 'react';

import { startNetwork } from '@/lib/network';

// The moving dots and lines in the hero. The drawing code is in src/lib/network.ts.
export function NodeNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) return startNetwork(canvasRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="text-muted-foreground block h-full w-full opacity-60"
    />
  );
}
