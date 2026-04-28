/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enables Next.js to build a fully static HTML export
  // Essential for deploying cheaply to static hosts without a Node server
  output: 'export',
  
  // Since we are doing a static export, we must disable Next.js's built-in 
  // Image Optimization API, as it requires a server to resize images on the fly.
  // We use standard <img /> tags in our components, so this is perfect.
  images: {
    unoptimized: true,
  },
  
  // Enforces strict React mode to catch potential bugs early
  reactStrictMode: true,
}

module.exports = nextConfig