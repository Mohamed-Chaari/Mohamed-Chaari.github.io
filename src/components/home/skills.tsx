import { Section } from '@/components/section';
import { languages, skillGroups } from '@/data/skills';

// One row: the title on the left and the content on the right. On phones, one above the other.
function Row({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 border-t py-6 md:grid-cols-[13rem_1fr] md:gap-8">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      {skillGroups.map((group) => (
        <Row key={group.title} title={group.title}>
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
        </Row>
      ))}
      <Row title="Languages">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-5 lg:grid-cols-4">
          {languages.map((language) => (
            <li key={language.name}>
              <p className="font-medium">{language.name}</p>
              <p className="text-muted-foreground text-sm">{language.level}</p>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  );
}
