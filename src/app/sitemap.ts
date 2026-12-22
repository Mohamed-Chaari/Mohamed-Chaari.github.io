import type { MetadataRoute } from 'next';

import { siteUrl } from '@/data/profile';
import { projectsWithPage } from '@/data/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...projectsWithPage.map(({ slug }) => ({
      url: `${siteUrl}/projects/${slug}`
    }))
  ];
}
