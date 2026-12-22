type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id={`${id}-heading`}
          className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
