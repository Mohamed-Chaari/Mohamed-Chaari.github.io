'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { ProjectCard } from '@/components/ui/project-card';
import { SectionHeading } from '@/components/ui/section-heading';
import type { Project } from '@/lib/mdx';

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const reducedMotion = useReducedMotion();

  const featured = projects.find((project) => project.featured);
  const rest = projects.filter((project) => project.slug !== featured?.slug);

  return (
    <section id="projects" className="py-20" aria-labelledby="projects-heading">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="A small set of production work focused on data reliability, backend simplicity, and cloud cost control."
        />

        <div className="space-y-6">
          {featured ? (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            >
              <ProjectCard project={featured} highlight />
            </motion.div>
          ) : null}

          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut', delay: reducedMotion ? 0 : 0.05 * index }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
