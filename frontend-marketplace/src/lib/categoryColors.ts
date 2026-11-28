// Color de cartulina por categoría (las sembradas por el backend)
const BY_NAME: Record<string, string> = {
  Laptops: 'var(--color-tag-naranja)',
  'Periféricos': 'var(--color-tag-lima)',
  Monitores: 'var(--color-tag-amarillo)',
  Audio: 'var(--color-tag-rosa)',
  Smartwatches: 'var(--color-tag-celeste)',
  Almacenamiento: 'var(--color-tag-lila)',
};

const CYCLE = [
  'var(--color-tag-naranja)',
  'var(--color-tag-lima)',
  'var(--color-tag-amarillo)',
  'var(--color-tag-rosa)',
  'var(--color-tag-celeste)',
  'var(--color-tag-lila)',
];

// Sin categoría: cartulina amarilla, la de "oferta" en cualquier stand
export function categoryColor(category?: { id: number; nombre: string } | null) {
  if (!category) return 'var(--color-tag-amarillo)';
  return BY_NAME[category.nombre] ?? CYCLE[category.id % CYCLE.length];
}
