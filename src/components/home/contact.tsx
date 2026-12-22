import { Github, Linkedin } from 'lucide-react';

import { CopyEmail } from '@/components/home/copy-email';
import { ExternalLink } from '@/components/external-link';
import { Section } from '@/components/section';
import { profile } from '@/data/profile';

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-muted-foreground max-w-xl leading-7">
        {profile.availability} Email is the best way to reach me.
      </p>
      <div className="mt-6">
        <CopyEmail email={profile.email} />
      </div>
      <div className="mt-6 flex flex-wrap gap-6">
        <ExternalLink href={profile.github}>
          <Github className="size-4" aria-hidden />
          GitHub
        </ExternalLink>
        <ExternalLink href={profile.linkedin}>
          <Linkedin className="size-4" aria-hidden />
          LinkedIn
        </ExternalLink>
      </div>
    </Section>
  );
}
