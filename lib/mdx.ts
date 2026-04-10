import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  stack: z.array(z.string()),
  featured: z.boolean(),
  date: z.string(),
  github: z.string().optional(),
  live: z.string().optional(),
  cover: z.string().optional()
});

export type Project = z.infer<typeof schema> & {
  slug: string;
  body: { raw: string };
};

const projectsDir = path.join(process.cwd(), 'content', 'projects');

export function getAllProjects(): Project[] {
  if (!fs.existsSync(projectsDir)) return [];

  return fs
    .readdirSync(projectsDir)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const source = fs.readFileSync(path.join(projectsDir, file), 'utf8');
      const { data, content } = matter(source);
      const frontmatter = schema.parse(data);

      return {
        ...frontmatter,
        slug,
        body: { raw: content }
      };
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
