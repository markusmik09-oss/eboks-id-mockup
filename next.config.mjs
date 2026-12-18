/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statisk eksport, så projektet kan hostes på fx GitHub Pages
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
