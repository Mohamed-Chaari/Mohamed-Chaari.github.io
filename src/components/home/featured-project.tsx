import { FigureFlow } from '@/components/figure-flow';
import { ProjectLinks } from '@/components/home/project-links';
import { ScreenshotImage } from '@/components/screenshot-image';
import { ToolList } from '@/components/tool-list';
import type { Project } from '@/data/projects';

export function FeaturedProject({ project }: { project: Project }) {
  const screenshot = project.page?.screenshots?.[0];

  return (
    <article className="bg-card hover:border-accent overflow-hidden rounded-xl border transition-[border-color,translate] duration-200 motion-safe:hover:-translate-y-1 lg:grid lg:grid-cols-2">
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <p className="text-muted-foreground text-sm">{project.kind}</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight sm:text-4xl">
            {project.title}
          </h3>
        </div>
        <p className="leading-7 sm:text-lg sm:leading-8">{project.summary}</p>
        <ToolList tools={project.tools} />
        <div className="mt-auto pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>

      {screenshot ? (
        <ScreenshotImage
          file={screenshot.file}
          alt={screenshot.alt}
          sizes="(min-width: 1152px) 544px, (min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] h-full w-full border-t object-cover object-top-left lg:aspect-auto lg:border-t-0 lg:border-l"
        />
      ) : null}

      {project.figures ? (
        <div className="border-t p-6 sm:p-8 lg:col-span-2">
          <FigureFlow figures={project.figures} note={project.figuresNote} />
        </div>
      ) : null}
    </article>
  );
}
