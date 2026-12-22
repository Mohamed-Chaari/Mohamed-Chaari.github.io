import type { Metadata } from 'next';

import { ButtonLink } from '@/components/button-link';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
  description: 'This page does not exist.',
  alternates: { canonical: null }
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-accent text-sm">Error 404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        This page does not exist
      </h1>
      <p className="text-muted-foreground mt-4 max-w-xl">
        The link may be old, or the address may have a typo.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/#projects" variant="outline">
          See my projects
        </ButtonLink>
      </div>
    </div>
  );
}
