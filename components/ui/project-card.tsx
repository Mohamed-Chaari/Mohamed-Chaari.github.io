import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';

import { TechBadge } from '@/components/ui/tech-badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Project } from '@/lib/mdx';

type ProjectCardProps = {
  project: Project;
  highlight?: boolean;
};

export function ProjectCard({ project, highlight = false }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden transition-colors hover:border-foreground/30">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[16/9] w-full border-b border-border">
          <Image
            src={project.cover ?? '/og-image.png'}
            alt={project.title}
            fill
            sizes={highlight ? '(max-width: 1024px) 100vw, 1200px' : '(max-width: 1024px) 100vw, 600px'}
            className="object-cover"
            priority={highlight}
          />
        </div>
      </Link>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-xl">
            <Link href={`/projects/${project.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {project.title}
            </Link>
          </CardTitle>
          <div className="flex items-center gap-2">
            {project.github ? (
              <Link
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} source code`}
                className="rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github className="size-4" />
              </Link>
            ) : null}
            {project.live ? (
              <Link
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ExternalLink className="size-4" />
              </Link>
            ) : null}
          </div>
        </div>
        <CardDescription className="line-clamp-2 min-h-10 text-sm">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <TechBadge key={`${project.slug}-${item}`}>{item}</TechBadge>
        ))}
      </CardContent>
    </Card>
  );
}
