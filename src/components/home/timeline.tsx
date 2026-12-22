import { Section } from '@/components/section';
import { education, experience, type TimelineEntry } from '@/data/experience';

function TimelineList({
  title,
  entries
}: {
  title: string;
  entries: TimelineEntry[];
}) {
  return (
    <div>
      <h3 className="mb-6 text-xl font-semibold">{title}</h3>
      <ol className="relative space-y-9 border-l">
        <li
          aria-hidden
          className="timeline-line bg-accent absolute inset-y-0 -left-px w-px origin-top"
        />
        {entries.map((entry) => (
          <li key={entry.title} className="relative pl-6">
            <span
              aria-hidden
              className="border-accent bg-card absolute top-1 -left-1.5 size-3 rounded-full border-2"
            />
            <p className="text-accent text-sm font-medium">{entry.period}</p>
            <h4 className="mt-1 text-lg leading-snug font-semibold">
              {entry.title}
            </h4>
            <p className="text-sm">{entry.place}</p>
            <p className="text-muted-foreground mt-2 leading-7">{entry.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Timeline() {
  return (
    <Section id="experience" title="Experience and education" tone="band">
      <div className="grid gap-12 md:grid-cols-2">
        <TimelineList title="Experience" entries={experience} />
        <TimelineList title="Education" entries={education} />
      </div>
    </Section>
  );
}
