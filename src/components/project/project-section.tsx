type Props = {
  title: string;
  children: React.ReactNode;
};

export function ProjectSection({ title, children }: Props) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="text-muted-foreground max-w-3xl space-y-4 leading-7">
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="text-muted-foreground max-w-3xl list-disc space-y-2 pl-5 leading-7">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
