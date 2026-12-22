type Props = {
  file: string;
  alt: string;
  sizes: string;
  className?: string;
  loading?: 'lazy' | 'eager';
};

// Shows public/projects/<file>.webp, and a smaller copy on small screens.
// GitHub Pages cannot resize images, so a plain <img> with two files is enough here.
export function ScreenshotImage({
  file,
  alt,
  sizes,
  className = '',
  loading = 'lazy'
}: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/projects/${file}.webp`}
      srcSet={`/projects/${file}-640.webp 640w, /projects/${file}.webp 1280w`}
      sizes={sizes}
      width={1280}
      height={900}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}
