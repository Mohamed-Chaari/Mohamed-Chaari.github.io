import { FeaturedProject } from '@/components/home/featured-project';
import { ProjectCard } from '@/components/home/project-card';
import { Section } from '@/components/section';
import { projects } from '@/data/projects';

export function Projects() {
  const featured = projects.filter((project) => project.size === 'featured');
  const others = projects.filter((project) => project.size !== 'featured');

  return (
    <Section id="projects" title="Projects">
      {featured.map((project) => (
        <FeaturedProject key={project.slug} project={project} />
      ))}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
