import type { MetadataRoute } from 'next';
import { catalogCategories } from '@/lib/catalog-categories';
import { routing } from '@/i18n/routing';

// Genera /sitemap.xml con páginas y categorías en cada idioma soportado.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ellyspartyrental.com';
  const locales = routing.locales;
  // Agregar aquí nuevas páginas públicas para incluirlas en el sitemap.
  const pages = ['', '/servicios', '/sobre-nosotros', '/contacto'];
  const categories = catalogCategories;
  const entries: MetadataRoute.Sitemap = [];
  // Relaciona las versiones traducidas de una misma página para los buscadores.
  const languageAlternates = (path: string) => ({
    languages: Object.fromEntries(
      locales.map((locale) => [locale, `${baseUrl}/${locale}${path}`]),
    ),
  });

  // No usar la fecha de cada visita: lastModified requiere fechas reales de edición.
  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: `${baseUrl}/${locale}${page}`,
        alternates: languageAlternates(page),
        changeFrequency: page === '' ? 'monthly' : 'weekly',
        priority: page === '' ? 1.0 : 0.8,
      });
    }
    for (const cat of categories) {
      entries.push({
        url: `${baseUrl}/${locale}/servicios/${cat}`,
        alternates: languageAlternates(`/servicios/${cat}`),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return entries;
}
