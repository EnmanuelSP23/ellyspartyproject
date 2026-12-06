// Identificadores de URL compartidos por la validación del catálogo y el sitemap.
// Al agregar una categoría, actualizar también las tarjetas, el inventario y ambos JSON.
export const catalogCategories = [
  'bouncy-houses',
  'pool-water',
  'sillas-mesas',
  'party-add-ons',
] as const;

export type CatalogCategory = (typeof catalogCategories)[number];

// Valida el segmento recibido por URL antes de buscar sus productos y traducciones.
export function isCatalogCategory(value: string): value is CatalogCategory {
  return catalogCategories.some((category) => category === value);
}
