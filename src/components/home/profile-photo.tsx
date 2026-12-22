import { MapPin } from 'lucide-react';

import { PhotoTilt } from '@/components/home/photo-tilt';
import { profile } from '@/data/profile';

// The framed photo in the hero: a coloured block behind, then a card with the photo and the city.
// Small above the name on phones, large on the right on desktop.
export function ProfilePhoto() {
  return (
    <PhotoTilt className="relative w-32 shrink-0 lg:mt-0 lg:mr-8 lg:w-80">
      <div
        aria-hidden
        className="photo-block bg-button absolute inset-0 translate-x-2 translate-y-2 rounded-xl lg:translate-x-4 lg:translate-y-4"
      />
      <div className="photo-card bg-card relative rounded-xl border p-1.5 lg:p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photo.webp"
          srcSet="/photo-280.webp 280w, /photo.webp 700w"
          sizes="(min-width: 1024px) 296px, 116px"
          width={700}
          height={800}
          alt={profile.photoAlt}
          fetchPriority="high"
          className="h-auto w-full rounded-lg"
        />
        <figcaption className="hidden items-center gap-2 px-1 pt-3 text-sm lg:flex">
          <MapPin className="text-accent size-4" aria-hidden />
          {profile.location}
        </figcaption>
      </div>
    </PhotoTilt>
  );
}
