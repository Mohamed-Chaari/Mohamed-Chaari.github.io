import { CertificationsSection } from '@/components/sections/certifications';
import { ContactSection } from '@/components/sections/contact';
import { HeroSection } from '@/components/sections/hero';
import { ProjectsSection } from '@/components/sections/projects';
import { SkillsSection } from '@/components/sections/skills';
import { Separator } from '@/components/ui/separator';
import { getAllProjects } from '@/lib/mdx';

export const dynamic = 'force-static';

export default function HomePage() {
  const projects = getAllProjects();

  return (
    <>
      <HeroSection />
      <Separator />
      <SkillsSection />
      <Separator />
      <ProjectsSection projects={projects} />
      <Separator />
      <CertificationsSection />
      <Separator />
      <ContactSection />
    </>
  );
}
