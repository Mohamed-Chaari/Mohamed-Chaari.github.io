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
      <h3 className="text-accent mb-5 text-sm font-medium">{title}</h3>
      <ol className="space-y-8">
        {entries.map((entry) => (
          <li key={entry.title}>
            <p className="text-muted-foreground text-sm">{entry.period}</p>
            <h4 className="mt-1 font-semibold">{entry.title}</h4>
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
    <Section id="experience" title="Experience and education">
      <div className="grid gap-12 md:grid-cols-2">
        <TimelineList title="Experience" entries={experience} />
        <TimelineList title="Education" entries={education} />
      </div>
    </Section>
  );
}
