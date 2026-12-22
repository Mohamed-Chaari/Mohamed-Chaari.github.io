import { ExternalLink } from '@/components/external-link';
import { Section } from '@/components/section';
import { certifications } from '@/data/certifications';

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="divide-y border-y">
        {certifications.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <div className="sm:w-1/2">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.provider}</p>
            </div>
            <p className="text-sm sm:flex-1">{item.status}</p>
            {item.link ? (
              <ExternalLink href={item.link}>
                View certificate<span className="sr-only">: {item.title}</span>
              </ExternalLink>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
