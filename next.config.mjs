import { createContentlayerPlugin } from 'next-contentlayer2';

const withContentlayer = createContentlayerPlugin({
  configPath: './contentlayer.config.ts'
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  }
};

export default withContentlayer(nextConfig);
