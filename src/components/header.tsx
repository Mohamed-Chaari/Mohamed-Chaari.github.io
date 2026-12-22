'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { ThemeToggle } from '@/components/theme-toggle';
import { useActiveSection } from '@/components/use-active-section';
import { profile } from '@/data/profile';

const links = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#certifications', label: 'Certifications' },
  { href: '/#contact', label: 'Contact' }
];

const sectionIds = links.map((link) => link.href.replace('/#', ''));

const linkStyle =
  'block border-b-2 border-transparent py-3 text-sm transition-colors md:py-2';

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const close = () => setOpen(false);

  return (
    <header
      className="bg-background sticky top-0 z-40 border-b"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          onClick={close}
          className="mr-auto py-4 text-sm font-semibold"
        >
          {profile.name}
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu"
          className="text-muted-foreground hover:text-foreground order-1 -mx-3 inline-flex size-11 items-center justify-center md:hidden"
        >
          {open ? (
            <X className="size-5" aria-hidden />
          ) : (
            <Menu className="size-5" aria-hidden />
          )}
        </button>

        <ul
          id="menu"
          className={`${open ? 'block' : 'hidden'} order-2 w-full pb-3 md:order-none md:flex md:w-auto md:gap-6 md:pb-0`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={close}
                aria-current={
                  link.href === `/#${active}` ? 'location' : undefined
                }
                className={`${linkStyle} ${link.href === `/#${active}` ? 'text-foreground md:border-accent' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={profile.cv}
          download
          className="hover:bg-muted hidden h-9 items-center rounded-md border px-3 text-sm font-medium transition-colors lg:inline-flex"
        >
          Download CV
        </a>
        <ThemeToggle />
      </nav>
      {/* Shows how far down the page you are. */}
      <div
        aria-hidden
        className="scroll-progress bg-accent absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0"
      />
    </header>
  );
}
