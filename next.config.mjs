/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a second dev server (e.g. a preview) build into its own folder instead of
  // sharing .next with the main one. Unset, this stays the default .next.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.simpleicons.org',
      },
    ],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      type: 'asset/resource',
    })
    return config
  },
}

export default nextConfig;
