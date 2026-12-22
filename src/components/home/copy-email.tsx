'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

type Status = 'idle' | 'copied' | 'failed';

const messages: Record<Status, string> = {
  idle: '',
  copied: 'Email address copied.',
  failed: 'Copying did not work. Please select the address instead.'
};

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  const Icon = status === 'copied' ? Check : Copy;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          href={`mailto:${email}`}
          className="text-accent text-lg font-medium break-all underline-offset-4 hover:underline sm:text-xl"
        >
          {email}
        </a>
        <button
          type="button"
          onClick={copy}
          className="hover:bg-muted inline-flex h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors"
        >
          <Icon className="size-4" aria-hidden />
          Copy email
        </button>
      </div>
      <p role="status" className="text-muted-foreground mt-2 min-h-5 text-sm">
        {messages[status]}
      </p>
    </div>
  );
}
