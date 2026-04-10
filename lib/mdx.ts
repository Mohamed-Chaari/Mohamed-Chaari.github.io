import { allProjects } from 'contentlayer/generated';

export function getAllProjects() {
  return [...allProjects]
    .filter((project) => !project.slug.startsWith('_'))
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getProjectBySlug(slug: string) {
  return getAllProjects().find((project) => project.slug === slug);
}
