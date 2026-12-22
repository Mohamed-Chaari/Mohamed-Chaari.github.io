import { Section } from '@/components/section';
import { skillGroups } from '@/data/skills';

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-8">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="gap-6 md:grid md:grid-cols-[12rem_1fr]"
          >
            <h3 className="text-accent mb-3 text-sm font-medium md:pt-1.5">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="bg-card rounded-md border px-3 py-1.5 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
