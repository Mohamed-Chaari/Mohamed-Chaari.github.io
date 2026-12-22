import { profile } from '@/data/profile';

// The photo in the hero. Small above the name on phones, large on the right on desktop.
export function ProfilePhoto() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/photo.webp"
      srcSet="/photo-280.webp 280w, /photo.webp 700w"
      sizes="(min-width: 1024px) 304px, 112px"
      width={700}
      height={800}
      alt={profile.photoAlt}
      fetchPriority="high"
      className="border-border -mt-8 h-auto w-28 rounded-lg border lg:mt-0 lg:mr-8 lg:w-76"
    />
  );
}
