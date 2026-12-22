import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProjectArticle } from '@/components/project/project-article';
import { profile } from '@/data/profile';
import { projectsWithPage } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsWithPage.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsWithPage.find((item) => item.slug === slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} | ${profile.name}`,
    description: project.page.description,
    path: `/projects/${slug}`
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projectsWithPage.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const next = projectsWithPage[(index + 1) % projectsWithPage.length];
  return <ProjectArticle project={projectsWithPage[index]} next={next} />;
}
