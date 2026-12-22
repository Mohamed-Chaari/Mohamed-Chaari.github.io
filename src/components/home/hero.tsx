import { Download, Github, Linkedin, Mail } from 'lucide-react';

import { ButtonLink } from '@/components/button-link';
import { ProfilePhoto } from '@/components/home/profile-photo';
import { NodeNetwork } from '@/components/home/node-network';
import { profile } from '@/data/profile';

const links = [
  { href: profile.github, label: 'GitHub', icon: Github },
  { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail }
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Small screens: a thin band above the text. Large screens: the right side. */}
      <div className="h-16 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[62%] lg:h-auto">
        <NodeNetwork />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-16">
        <ProfilePhoto />
        <div className="mt-5 lg:order-first lg:mt-0 lg:max-w-[56%]">
          <p className="text-accent text-sm font-medium">{profile.label}</p>
          <h1
            id="hero-heading"
            className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="text-muted-foreground mt-5 text-base leading-7 sm:text-lg">
            {profile.intro}
          </p>
          <p className="border-accent mt-5 border-l-2 pl-4 leading-7 font-medium text-balance">
            {profile.availability}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#projects">View projects</ButtonLink>
            <ButtonLink href={profile.cv} variant="outline" download>
              <Download className="size-4" aria-hidden />
              Download CV
            </ButtonLink>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-6">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 py-3 text-sm transition-colors"
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
