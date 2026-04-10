'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { SectionHeading } from '@/components/ui/section-heading';

const certifications = [
  {
    provider: 'DeepLearning.AI',
    title: 'Data Engineering (AWS)'
  },
  {
    provider: 'IBM',
    title: 'Data Engineering Professional'
  },
  {
    provider: 'IBM',
    title: 'Data Architect'
  },
  {
    provider: 'IBM',
    title: 'Data Warehouse Engineer'
  }
];

export function CertificationsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="py-20" aria-labelledby="certifications-heading">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Certifications"
          subtitle="Recognized training in data engineering, cloud architecture, and enterprise analytics systems."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((certification, index) => (
            <motion.article
              key={`${certification.provider}-${certification.title}`}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut', delay: reducedMotion ? 0 : 0.05 * index }}
              className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/35"
            >
              <p className="text-sm text-muted-foreground">{certification.provider}</p>
              <h3 className="mt-2 text-base font-medium tracking-tight">{certification.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
