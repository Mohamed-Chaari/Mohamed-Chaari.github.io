import { Download, Github, Linkedin, Phone } from 'lucide-react';

import { DataStreams } from '@/components/home/data-streams';
import { CopyEmail } from '@/components/home/copy-email';
import { ExternalLink } from '@/components/external-link';
import { profile } from '@/data/profile';

// The coloured band. Inside it the accent colour is white, so links and focus rings stay readable.
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-band relative overflow-hidden py-16 text-white [--accent:#fff] sm:py-20"
    >
      <DataStreams place="contact" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* data-text: the moving background stays faint behind this block. */}
        <div data-text className="w-fit">
          <h2
            id="contact-heading"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Contact
          </h2>
          <p className="mt-5 max-w-xl leading-7 sm:text-lg sm:leading-8">
            {profile.availability} Email is the best way to reach me.
          </p>
          <div className="mt-8">
            <CopyEmail email={profile.email} />
          </div>
          <a
            href={`tel:${profile.phone.replaceAll(' ', '')}`}
            className="mt-1 inline-flex items-center gap-2.5 py-2 text-lg font-medium underline-offset-4 hover:underline"
          >
            <Phone className="size-5" aria-hidden />
            {profile.phone}
          </a>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline"
            >
              <Download className="size-4" aria-hidden />
              Download CV
            </a>
            <ExternalLink href={profile.github}>
              <Github className="size-4" aria-hidden />
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.linkedin}>
              <Linkedin className="size-4" aria-hidden />
              LinkedIn
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
