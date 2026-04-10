'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useMemo, useRef } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Node = { x: number; y: number; vx: number; vy: number };

function AnimatedParticleGraph() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const reducedMotion = useReducedMotion();

  const nodes = useMemo<Node[]>(
    () =>
      Array.from({ length: 24 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08
      })),
    []
  );

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;

    const svg = svgRef.current;
    const circles = Array.from(svg.querySelectorAll('circle'));
    const lines = Array.from(svg.querySelectorAll('line'));

    let raf = 0;

    const tick = () => {
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x <= 0 || node.x >= 100) node.vx *= -1;
        if (node.y <= 0 || node.y >= 100) node.vy *= -1;
      });

      nodes.forEach((node, index) => {
        circles[index]?.setAttribute('cx', node.x.toFixed(3));
        circles[index]?.setAttribute('cy', node.y.toFixed(3));
      });

      let lineIndex = 0;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          const line = lines[lineIndex];

          if (!line) continue;

          if (distance < 22) {
            line.setAttribute('x1', a.x.toFixed(3));
            line.setAttribute('y1', a.y.toFixed(3));
            line.setAttribute('x2', b.x.toFixed(3));
            line.setAttribute('y2', b.y.toFixed(3));
            line.setAttribute('opacity', String(Math.max(0.08, (22 - distance) / 22)));
          } else {
            line.setAttribute('opacity', '0');
          }
          lineIndex += 1;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [nodes, reducedMotion]);

  const maxLines = (nodes.length * (nodes.length - 1)) / 2;

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 h-full w-full text-muted"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: maxLines }).map((_, index) => (
        <line key={`line-${index}`} x1="0" y1="0" x2="0" y2="0" stroke="currentColor" strokeWidth="0.12" opacity="0" />
      ))}
      {nodes.map((node, index) => (
        <circle key={`node-${index}`} cx={node.x} cy={node.y} r="0.28" fill="currentColor" opacity="0.7" />
      ))}
    </svg>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const heroTitle = 'Data Engineer | Cloud Architect | Big Data Specialist';
  const heroBio =
    'Top-ranking Computer Science student at ISIMS Sfax (GPA: 15.43/20), specializing in Big Data & Analytics. Expert in architecting robust cloud infrastructures and end-to-end ETL pipelines.';

  const items = [
    <p key="eyebrow" className="text-sm text-muted-foreground">
      {heroTitle}
    </p>,
    <h1 key="title" className="text-4xl font-semibold tracking-tight sm:text-6xl">
      Mohamed Chaari
    </h1>,
    <p key="tagline" className="max-w-2xl text-base text-muted-foreground sm:text-lg">
      {heroBio}
    </p>,
    <div key="actions" className="flex flex-wrap items-center gap-3">
      <Link href="#projects" className={cn(buttonVariants({ variant: 'default' }))}>
        View Projects
      </Link>
      <Link href="/cv.pdf" download className={cn(buttonVariants({ variant: 'outline' }))}>
        Download CV
      </Link>
    </div>
  ];

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden" aria-labelledby="hero-heading">
      <AnimatedParticleGraph />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: 'easeOut', delay: reducedMotion ? 0 : 0.1 * index }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
