/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'es', 'fr', 'ar', 'zh'],
    defaultLocale: 'en',
  },
};

export default nextConfig;