'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.')
});

type ContactFormValues = z.infer<typeof schema>;

type FormStatus =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string };

const socialLinks = [
  { href: 'https://github.com/Mohamed-Chaari', label: '@Mohamed-Chaari', icon: Github },
  { href: 'https://www.linkedin.com/in/mohamed-chaari/', label: '/in/mohamed-chaari', icon: Linkedin },
  { href: 'mailto:hello@example.com', label: 'hello@example.com', icon: Mail },
  { href: 'https://x.com/mohamed_chaari', label: '@mohamed_chaari', icon: Twitter }
];

export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', message: '' }
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ type: 'idle' });

    if (!web3FormsKey) {
      setStatus({ type: 'error', message: 'Contact form is not configured.' });
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: values.name,
          email: values.email,
          message: values.message,
          subject: 'Portfolio message'
        })
      });

      const payload = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !payload.success) {
        setStatus({ type: 'error', message: payload.message ?? 'Could not send message.' });
        return;
      }

      reset();
      setStatus({ type: 'success', message: 'Message sent. I will reply soon.' });
    } catch {
      setStatus({ type: 'error', message: 'Could not send message.' });
    }
  });

  return (
    <section id="contact" className="py-20" aria-labelledby="contact-heading">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact"
          subtitle="If you have a project in motion or an infrastructure challenge to solve, send a message."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            className="space-y-6"
          >
            <p className="max-w-xl text-muted-foreground">
              I focus on backend and data systems where reliability matters. Open to senior engineering and cloud architecture conversations.
            </p>

            <ul className="space-y-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group inline-flex items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="size-4" />
                    <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform group-hover:after:scale-x-100">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut', delay: reducedMotion ? 0 : 0.05 }}
            onSubmit={onSubmit}
            className="space-y-4 rounded-xl border border-border bg-card p-6"
          >
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                {...register('name')}
                className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
              />
              {errors.name ? <p className="text-sm text-red-300">{errors.name.message}</p> : null}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
              />
              {errors.email ? <p className="text-sm text-red-300">{errors.email.message}</p> : null}
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                {...register('message')}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
              />
              {errors.message ? <p className="text-sm text-red-300">{errors.message.message}</p> : null}
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>

            {status.type === 'success' ? (
              <p className="text-sm text-emerald-300">{status.message}</p>
            ) : status.type === 'error' ? (
              <p className="text-sm text-red-300">{status.message}</p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
