<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Contexto del proyecto

Sitio bilingüe de **Elly's Party Rental**, negocio de alquiler de equipos para
fiestas en Massachusetts. Dominio: https://ellyspartyrental.com.
Repositorio: https://github.com/EnmanuelSP23/ellyspartyproject (rama principal: `main`).

## Stack y ejecución

- Next.js 16.2.10, App Router, React 19, TypeScript y Tailwind CSS v4.
- Internacionalización con `next-intl` v4; español por defecto e inglés.
- `npm run dev`: desarrollo local.
- `npm run build`: compilación de producción.
- `npm run lint`: ESLint.
- `npx tsc --noEmit`: validación de tipos.

## Organización

- `app/[locale]/layout.tsx`: estructura compartida, metadatos base, datos
  estructurados `LocalBusiness` y Google Analytics.
- `app/[locale]/page.tsx`: inicio con presentación, categorías, pasos y FAQ.
- `app/[locale]/servicios/page.tsx`: tarjetas de categorías.
- `app/[locale]/servicios/[categoria]/page.tsx`: productos, precios y multimedia.
- `app/[locale]/contacto/page.tsx`: teléfono, correo y zonas de servicio;
  no procesa reservas ni formularios.
- `app/[locale]/sobre-nosotros/page.tsx`: presentación y misión.
- `app/components/`: navegación compartida y pie de página.
- `messages/es.json` y `messages/en.json`: textos de ambos idiomas.
- `i18n/routing.ts`: idiomas y configuración de navegación.
- `i18n/request.ts`: carga del JSON correspondiente al idioma.
- `proxy.ts`: detección y enrutamiento de idioma.
- `lib/catalog-categories.ts`: identificadores válidos de categorías.
- `public/inventario/`: imágenes y multimedia del catálogo.
- `app/sitemap.ts` y `app/robots.ts`: archivos públicos para buscadores.

## Pautas de mantenimiento

- Mantener las mismas claves de traducción en ambos JSON. No admiten comentarios.
- Los identificadores de productos deben coincidir con las claves de
  `CategoryDetail.categories` en ambos idiomas.
- Precios y rutas de multimedia se editan en `BD_IMAGENES_PRECIOS`, dentro de
  la página de detalle de categoría; nombres, medidas y descripciones, en los JSON.
- Al crear una categoría, actualizar la lista compartida, las tarjetas,
  el inventario y las traducciones.
- Referenciar `public/inventario/archivo.jpg` como `/inventario/archivo.jpg`.
  Respetar mayúsculas y minúsculas de los nombres de archivo.
- Conservar el prefijo de idioma en los enlaces internos.
- Sincronizar teléfono, correo, horarios y redes entre Contacto, Footer,
  traducciones y datos estructurados del layout, según corresponda.
- Google Analytics solo se carga si existe `NEXT_PUBLIC_GA_ID` en el entorno.
  No documentar valores privados ni subir archivos de entorno.
- Mantener comentarios cortos, explicativos y en español, centrados en decisiones
  y dependencias útiles para quien reciba el proyecto.
- No alterar lógica, diseño ni contenido cuando el pedido sea solo de documentación.
- Revisar cambios existentes antes de editar o hacer commit; no descartar trabajo ajeno.
- Hacer commit y push únicamente cuando el usuario lo solicite.

## Estado y pendientes

- Último commit subido durante esta conversación: `291bd1b` en `main`.
  Incluye el paquete Photo Booth + Hora Loca, fotos, mejoras de SEO y la
  traducción al español de la franja del inicio (`Hero.badge`).
- Photo Booth + Hora Loca figura a $300 en `party-add-ons` y utiliza
  `photobooth1.jpg`. También están disponibles `photobooth2.jpg` y `photobooth3.jpg`.
- Pendiente: el dueño debe confirmar duración e inclusiones del paquete;
  después se deben precisar sus descripciones en ambos idiomas.
- Se añadieron comentarios de mantenimiento en 16 archivos, sin modificar la
  salida ejecutable ni los estilos; se verificó con comparación de salida
  sin comentarios y `npx tsc --noEmit`.
- Esta entrega de documentación reúne los comentarios y la actualización de
  contexto en un commit local; el push a GitHub queda pendiente.
