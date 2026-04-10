import { createContentlayerPlugin } from 'next-contentlayer2';

const withContentlayer = createContentlayerPlugin({
  configPath: './contentlayer.config.ts'
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp']
  }
};

export default withContentlayer(nextConfig);
