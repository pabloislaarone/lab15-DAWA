import { discountPercent, formatPrice } from '@/lib/format';

const SIZES = {
  sm: { sale: 'text-base', regular: 'text-xs' },
  md: { sale: 'text-xl', regular: 'text-[13px]' },
  lg: { sale: 'text-4xl', regular: 'text-base' },
};

// Precio de venta, precio regular tachado y ahorro (si hay descuento)
export default function Price({
  precio,
  precioRegular,
  size = 'md',
  showSavings = false,
}: {
  precio: number | string;
  precioRegular?: number | string | null;
  size?: keyof typeof SIZES;
  showSavings?: boolean;
}) {
  const s = SIZES[size];
  const pct = discountPercent(precio, precioRegular);

  return (
    <div className="tabular whitespace-nowrap leading-tight">
      {pct !== null && (
        <p className={`${s.regular} text-ink-mute`}>
          <span className="sr-only">Precio regular: </span>
          <span className="line-through">{formatPrice(precioRegular!)}</span>
        </p>
      )}
      <p className={`${s.sale} font-extrabold tracking-tight ${pct !== null ? 'text-sale' : 'text-ink'}`}>
        <span className="sr-only">{pct !== null ? 'Precio oferta: ' : 'Precio: '}</span>
        {formatPrice(precio)}
      </p>
      {showSavings && pct !== null && (
        <p className="mt-1 text-sm font-semibold text-ok">
          Ahorras {formatPrice(Number(precioRegular) - Number(precio))} ({pct}%)
        </p>
      )}
    </div>
  );
}
