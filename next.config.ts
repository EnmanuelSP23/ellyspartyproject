import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin(); // Se encarga automáticamente de buscar ./i18n/request.ts

const nextConfig: NextConfig = {
  images: {
    // Dominios externos permitidos para next/image; no afecta a imágenes en public/.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default withNextIntl(nextConfig);
