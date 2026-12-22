type Props = {
  href: string;
  children: React.ReactNode;
};

export function ExternalLink({ href, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-accent inline-flex items-center gap-1.5 text-sm underline decoration-current/35 underline-offset-4 hover:decoration-current"
    >
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
