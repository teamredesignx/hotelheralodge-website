import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* Development only: lets a phone on the iPhone hotspot or home Wi-Fi run the page's scripts */
  allowedDevOrigins: ['172.20.10.*', '192.168.1.*'],
  /* English is served at "/", Nepali at "/ne", Hindi at "/hi" */
  async rewrites() {
    return [
      { source: '/', destination: '/en' },
      { source: '/:page(meals|airport-pickup|gallery|about)', destination: '/en/:page' },
      { source: '/legal/:doc', destination: '/en/legal/:doc' },
    ];
  },
  async redirects() {
    /* the Rooms page is gone: rooms are on the home page. Old links go there */
    return [
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      { source: '/rooms', destination: '/#rooms', permanent: true },
      /* the Services page is gone: the list of services is in the footer */
      { source: '/services', destination: '/', permanent: true },
      { source: '/:lang(ne|hi)/services', destination: '/:lang', permanent: true },
      /* the Location & contact page is gone: address, phones and map are in the footer */
      { source: '/contact', destination: '/', permanent: true },
      /* the Videos page is gone */
      { source: '/videos', destination: '/', permanent: true },
      { source: '/:lang(ne|hi)/videos', destination: '/:lang', permanent: true },
      { source: '/:lang(ne|hi)/contact', destination: '/:lang', permanent: true },
      { source: '/:lang(ne|hi)/rooms', destination: '/:lang#rooms', permanent: true },
    ];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
};

export default nextConfig;
