export const catalogCategories = [
  'bouncy-houses',
  'pool-water',
  'sillas-mesas',
  'party-add-ons',
] as const;

export type CatalogCategory = (typeof catalogCategories)[number];

export function isCatalogCategory(value: string): value is CatalogCategory {
  return catalogCategories.some((category) => category === value);
}
