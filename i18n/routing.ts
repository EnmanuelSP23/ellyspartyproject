// Configuración compartida por el proxy, la validación de rutas y el sitemap.
import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // Lista de todos los idiomas soportados
  locales: ['es', 'en'],

  // Idioma por defecto si no se detecta ninguno
  defaultLocale: 'es'
});

// Helpers de next-intl disponibles para navegar respetando esta configuración.
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);
