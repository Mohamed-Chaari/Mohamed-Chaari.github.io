import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { mdxComponents } from '@/components/mdx/MDXComponents';
import { Separator } from '@/components/ui/separator';
import { TechBadge } from '@/components/ui/tech-badge';
import { getAllProjects, getProjectBySlug } from '@/lib/mdx';
import { formatProjectDate } from '@/lib/utils';

export const dynamic = 'force-static';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project not found' };
  }

  return {
    title: `${project.title} — Mohamed Chaari`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Mohamed Chaari`,
      description: project.description,
      images: [project.cover ?? '/og-image.png']
    }
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="space-y-4">
        <p className="text-sm text-muted-foreground">{formatProjectDate(project.date)}</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="text-base text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TechBadge key={tag}>{tag}</TechBadge>
          ))}
        </div>
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border">
        <Image
          src={project.cover ?? '/og-image.png'}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
          priority
        />
      </div>

      <Separator className="my-10" />

      <div className="prose prose-invert max-w-none">
        <MDXRemote source={project.body.raw} components={mdxComponents} />
      </div>
    </article>
  );
}
