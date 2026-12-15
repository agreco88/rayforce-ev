import { CABLE_PRODUCTS } from "./cables.catalog";
import { CHARGER_PRODUCTS } from "./chargers.catalog";

/**
 * Un modelo `hidden` (sin stock) tuvo ficha publicada y la va a volver a tener:
 * su URL manda al listado con un redirect temporal en vez de dar 404. Cuando
 * vuelve el stock, la ficha reaparece sola.
 */
export function isHiddenProduct(slug: string): boolean {
  return [...CHARGER_PRODUCTS, ...CABLE_PRODUCTS].some(
    (product) => product.hidden && product.slug === slug,
  );
}
