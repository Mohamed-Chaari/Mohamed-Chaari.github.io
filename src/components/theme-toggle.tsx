'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
      aria-label="Switch between dark and light theme"
      className="text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-11 items-center justify-center rounded-md transition-colors"
    >
      {/* CSS picks the icon, so it is right before JavaScript loads. */}
      <Sun className="size-4 [.light_&]:hidden" aria-hidden="true" />
      <Moon className="hidden size-4 [.light_&]:block" aria-hidden="true" />
    </button>
  );
}
