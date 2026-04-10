import { ThemeToggle } from '@/components/ui/theme-toggle';

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 text-sm text-muted-foreground sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Mohamed Chaari · Built with Next.js</p>
        <ThemeToggle />
      </div>
    </footer>
  );
}
