import { Pipeline } from '@/components/home/pipeline';
import { ProjectLinks } from '@/components/home/project-links';
import { ToolList } from '@/components/tool-list';
import type { Project } from '@/data/projects';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flow-card bg-card hover:border-accent flex flex-col gap-4 rounded-xl border p-6 transition-[border-color,translate] duration-200 motion-safe:hover:-translate-y-1 sm:p-8">
      <div>
        <p className="text-muted-foreground text-sm">{project.kind}</p>
        <h3 className="mt-1 text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
      </div>
      <p className="text-muted-foreground leading-7">{project.summary}</p>
      {project.flow ? <Pipeline steps={project.flow} /> : null}
      <ToolList tools={project.tools} />
      <div className="mt-auto pt-1">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
