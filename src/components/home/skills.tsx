import { Section } from '@/components/section';
import { languages, skillGroups } from '@/data/skills';

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-xl font-semibold">{group.title}</h3>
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

      <h3 className="mt-12 mb-4 text-xl font-semibold">Languages</h3>
      <ul className="grid grid-cols-2 gap-x-8 gap-y-5 border-t pt-5 lg:grid-cols-4">
        {languages.map((language) => (
          <li key={language.name}>
            <p className="font-medium">{language.name}</p>
            <p className="text-muted-foreground text-sm">{language.level}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
