import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="text-muted-foreground border-t text-sm">
      <p className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
