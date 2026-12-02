/** Confirmed ad landing products and their minimum bulk order quantities. */
export const productLandings: Record<string, { name: string; headline: string; moq: number }> = {
  makhana: { name: 'Makhana (Fox Nuts)', headline: 'Bulk Makhana (Fox Nuts) — Export from India', moq: 50 },
  ginger: { name: 'Dry Ginger', headline: 'Bulk Dry Ginger — Export from India', moq: 50 },
  'turmeric-powder': { name: 'Turmeric Powder', headline: 'Bulk Turmeric Powder — Export from India', moq: 50 },
  moringa: { name: 'Moringa Leaf Powder', headline: 'Moringa Leaf Powder — Bulk Exporter & Supplier', moq: 25 },
};

export function landingForPath(pathname: string) {
  return productLandings[pathname.replace(/\/$/, '').replace(/^\/products\//, '')];
}
