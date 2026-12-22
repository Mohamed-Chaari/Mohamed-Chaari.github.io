import type { Metadata } from 'next';

import { profile } from '@/data/profile';

type PageInfo = {
  title: string;
  description: string;
  path: string;
};

// Builds the title, description and link preview for one page.
export function pageMetadata({ title, description, path }: PageInfo): Metadata {
  const image = {
    url: '/og-image.png',
    width: 1200,
    height: 630,
    alt: `${profile.name}, ${profile.label.toLowerCase()}`
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      type: 'website',
      locale: 'en',
      images: [image]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image]
    }
  };
}
