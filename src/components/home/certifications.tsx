import { CircleCheck, Clock } from 'lucide-react';

import { ExternalLink } from '@/components/external-link';
import { Section } from '@/components/section';
import { certifications } from '@/data/certifications';

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications" tone="band">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((item) => {
          const done = item.status === 'Completed';
          const Icon = done ? CircleCheck : Clock;

          return (
            <li
              key={item.title}
              className="bg-background flex flex-col rounded-xl border p-5"
            >
              <p className="text-muted-foreground text-sm">{item.provider}</p>
              <h3 className="mt-1 text-lg leading-snug font-semibold">
                {item.title}
              </h3>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-5 text-sm">
                <p className="inline-flex items-center gap-2">
                  <Icon
                    className={`size-4 ${done ? 'text-accent' : 'text-muted-foreground'}`}
                    aria-hidden
                  />
                  {item.status}
                </p>
                {item.link ? (
                  <ExternalLink href={item.link}>
                    Certificate<span className="sr-only">: {item.title}</span>
                  </ExternalLink>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
