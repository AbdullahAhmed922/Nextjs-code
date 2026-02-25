/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
   remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
       
      },
  ],
  reactCompiler: true,
};

export default nextConfig;
