'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Boxes,
  Cloud,
  Container,
  Cpu,
  Database,
  FileCode2,
  FileJson2,
  GitBranch,
  GitPullRequest,
  LineChart,
  Server,
  Waypoints,
  Workflow
} from 'lucide-react';

import { SectionHeading } from '@/components/ui/section-heading';
import { skillCategories, type SkillLevel } from '@/lib/skills';

const iconMap = {
  Workflow,
  Database,
  Waypoints,
  Cloud,
  Boxes,
  Cpu,
  Server,
  FileCode2,
  FileJson2,
  GitBranch,
  GitPullRequest,
  Container,
  Activity,
  LineChart
} as const;

const levelOpacity: Record<SkillLevel, string> = {
  expert: 'opacity-100',
  proficient: 'opacity-70',
  familiar: 'opacity-40'
};

export function SkillsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="skills" className="py-20" aria-labelledby="skills-heading">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills"
          subtitle="The stack I rely on to ship data-heavy products with predictable performance and low operational drag."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, categoryIndex) => (
            <motion.article
              key={category.category}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut', delay: reducedMotion ? 0 : 0.04 * categoryIndex }}
              whileHover={reducedMotion ? {} : { y: -2 }}
              className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/35"
            >
              <h3 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">{category.category}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => {
                  const Icon = iconMap[skill.icon as keyof typeof iconMap] ?? Server;

                  return (
                    <li key={`${category.category}-${skill.name}`} className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm">
                        <Icon className="size-4 text-muted-foreground" />
                        {skill.name}
                      </span>
                      <span
                        aria-label={skill.level}
                        className={`size-2 rounded-full bg-foreground ${levelOpacity[skill.level]}`}
                      />
                    </li>
                  );
                })}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
