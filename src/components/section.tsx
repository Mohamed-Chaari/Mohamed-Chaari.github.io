type Props = {
  id: string;
  title: string;
  // 'band' gives the section a slightly different background.
  tone?: 'plain' | 'band';
  children: React.ReactNode;
};

export function Section({ id, title, tone = 'plain', children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t py-14 sm:py-20 ${tone === 'band' ? 'bg-card' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id={`${id}-heading`}
          className="mb-8 text-3xl font-semibold tracking-tight sm:mb-10 sm:text-4xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
