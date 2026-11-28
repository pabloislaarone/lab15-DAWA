import { discountPercent } from '@/lib/format';

export default function DiscountBadge({
  precio,
  precioRegular,
  className = '',
}: {
  precio: number | string;
  precioRegular?: number | string | null;
  className?: string;
}) {
  const pct = discountPercent(precio, precioRegular);
  if (pct === null) return null;
  return (
    <span className={`tabular rounded-[4px] bg-sale px-2 py-1 text-xs font-bold leading-none text-panel ${className}`}>
      -{pct}%
    </span>
  );
}
