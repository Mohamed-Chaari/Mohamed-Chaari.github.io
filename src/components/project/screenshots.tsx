import { ScreenshotImage } from '@/components/screenshot-image';
import type { Screenshot } from '@/data/projects';

export function Screenshots({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {screenshots.map((item, index) => (
        <figure key={item.file} className={index === 0 ? 'md:col-span-2' : ''}>
          <ScreenshotImage
            file={item.file}
            alt={item.alt}
            sizes={
              index === 0
                ? '(min-width: 1088px) 1024px, 100vw'
                : '(min-width: 768px) 50vw, 100vw'
            }
            className="h-auto w-full rounded-lg border"
          />
          <figcaption className="text-muted-foreground mt-3 text-sm">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
