import Link from 'next/link';

type Props = {
  href: string;
  variant?: 'solid' | 'outline';
  download?: boolean;
  children: React.ReactNode;
};

const styles = {
  solid: 'bg-button text-button-text hover:bg-button-hover',
  outline: 'border bg-background hover:bg-muted'
};

export function ButtonLink({
  href,
  variant = 'solid',
  download,
  children
}: Props) {
  const className = `inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-colors ${styles[variant]}`;

  // Files such as the CV need a normal link, not a page change.
  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
