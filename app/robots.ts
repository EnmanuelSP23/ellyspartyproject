import type { MetadataRoute } from 'next';

// Genera /robots.txt: permite el rastreo público e indica dónde está el sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://ellyspartyrental.com/sitemap.xml',
  };
}
