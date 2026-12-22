import { Certifications } from '@/components/home/certifications';
import { Contact } from '@/components/home/contact';
import { Hero } from '@/components/home/hero';
import { Projects } from '@/components/home/projects';
import { Skills } from '@/components/home/skills';
import { Timeline } from '@/components/home/timeline';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Timeline />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}
