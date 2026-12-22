import { ArrowLeft, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

import { ExternalLink } from '@/components/external-link';
import { FigureFlow } from '@/components/figure-flow';
import { Diagram } from '@/components/project/diagram';
import {
  BulletList,
  Paragraphs,
  ProjectSection
} from '@/components/project/project-section';
import { Screenshots } from '@/components/project/screenshots';
import { ToolList } from '@/components/tool-list';
import type { ProjectWithPage } from '@/data/projects';

type Props = {
  project: ProjectWithPage;
  next: ProjectWithPage;
};

// The shared template for every project page. The text comes from src/data/projects.ts.
export function ProjectArticle({ project, next }: Props) {
  const { page } = project;

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/#projects"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 py-2 text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All projects
      </Link>

      <header className="mt-6 space-y-5">
        <div>
          <p className="text-accent text-sm">{project.kind}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
        </div>
        <p className="max-w-3xl text-lg leading-8">{project.summary}</p>
        <ToolList tools={project.tools} />
        {project.repo ? (
          <ExternalLink href={project.repo}>
            <Github className="size-4" aria-hidden />
            View the code on GitHub
          </ExternalLink>
        ) : null}
        {project.codeNote ? (
          <p className="text-muted-foreground text-sm">{project.codeNote}</p>
        ) : null}
      </header>

      {project.figures ? (
        <div className="mt-10 border-y py-6">
          <FigureFlow figures={project.figures} note={project.figuresNote} />
        </div>
      ) : null}

      <ProjectSection title="Problem">
        <Paragraphs items={page.problem} />
      </ProjectSection>

      <ProjectSection title="Architecture">
        <Diagram steps={page.diagram} note={page.diagramNote} />
      </ProjectSection>

      {page.story ? (
        <ProjectSection title={page.story.title}>
          <div className="border-accent border-l-2 pl-5">
            <Paragraphs items={page.story.paragraphs} />
          </div>
        </ProjectSection>
      ) : null}

      <ProjectSection title="Design decisions">
        <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {page.decisions.map((decision) => (
            <div key={decision.title}>
              <dt className="font-semibold">{decision.title}</dt>
              <dd className="text-muted-foreground mt-1.5 leading-7">
                {decision.text}
              </dd>
            </div>
          ))}
        </dl>
      </ProjectSection>

      {page.results ? (
        <ProjectSection title="Results">
          <BulletList items={page.results} />
        </ProjectSection>
      ) : null}

      {page.screenshots ? (
        <ProjectSection title="Dashboard">
          <Screenshots screenshots={page.screenshots} />
        </ProjectSection>
      ) : null}

      <ProjectSection title="Limits">
        <BulletList items={page.limits} />
      </ProjectSection>

      <nav aria-label="Next project" className="mt-16 border-t pt-8">
        <Link href={`/projects/${next.slug}`} className="group inline-block">
          <span className="text-muted-foreground block text-sm">
            Next project
          </span>
          <span className="group-hover:text-accent mt-1 inline-flex items-center gap-2 text-xl font-semibold">
            {next.title}
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </Link>
      </nav>
    </article>
  );
}
