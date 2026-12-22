import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

import { ExternalLink } from '@/components/external-link';
import type { Project } from '@/data/projects';

// "Read the case study", the repo link, or the "Code available on request" note.
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      {project.page ? (
        <Link
          href={`/projects/${project.slug}`}
          className="text-accent inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
        >
          {project.size === 'featured'
            ? 'Read the case study'
            : 'Project details'}
          <span className="sr-only">: {project.title}</span>
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : null}
      {project.repo ? (
        <ExternalLink href={project.repo}>
          <Github className="size-4" aria-hidden />
          Code<span className="sr-only"> of {project.title} on GitHub</span>
        </ExternalLink>
      ) : null}
      {project.codeNote ? (
        <p className="text-muted-foreground">{project.codeNote}</p>
      ) : null}
    </div>
  );
}
