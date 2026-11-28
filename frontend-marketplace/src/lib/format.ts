const soles = new Intl.NumberFormat('es-PE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(value: number | string) {
  return `S/ ${soles.format(Number(value))}`;
}

// Porcentaje de descuento redondeado; null si no hay precio regular mayor
export function discountPercent(precio: number | string, precioRegular?: number | string | null) {
  if (precioRegular === null || precioRegular === undefined) return null;
  const regular = Number(precioRegular);
  const sale = Number(precio);
  if (!(regular > sale)) return null;
  return Math.round(((regular - sale) / regular) * 100);
}
