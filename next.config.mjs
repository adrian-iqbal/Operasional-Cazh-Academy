/** @type {import('next').NextConfig} */
const nextConfig = {
  // images: {
  //   domains: [
  //     'cazh-assets-production.s3.ap-southeast-3.amazonaws.com',
  //     'cazh-assets-sandbox.s3.ap-southeast-3.amazonaws.com',
  //     'cazh-assets-staging.s3.ap-southeast-3.amazonaws.com',
  //     'cazh-assets-dev.s3.ap-southeast-3.amazonaws.com',
  //     'cazh-cdn.sgp1.digitaloceanspaces.com',
  //   ],
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
