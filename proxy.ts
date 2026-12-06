import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

// Detecta el idioma y dirige la visita a una ruta con prefijo /es o /en.
export const proxy = createMiddleware(routing);

export const config = {
  // Aplica a páginas; excluye API, rutas internas y archivos con extensión.
  matcher: ['/', '/(es|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};
