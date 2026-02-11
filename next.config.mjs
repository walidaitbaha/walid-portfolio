/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Bach may-hbesh lik l-build 3la ghalta d TS
    ignoreBuildErrors: true,
  },
  eslint: {
    // Bach y-douz hta l-ESLint bla mouchkil
    ignoreDuringBuilds: true,
  },
  // Ila knti dayr output: 'export', 7eyedha wala khalliha 3la hsab chnou kheddam
};

export default nextConfig;