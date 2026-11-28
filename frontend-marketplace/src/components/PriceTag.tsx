import { formatPrice } from '@/lib/format';

const SIZES = {
  sm: { notch: 9, box: 'h-7 pl-5 pr-2.5 gap-0.5', currency: 'text-[11px]', amount: 'text-[17px]', hole: 'left-[9px] size-1.5' },
  md: { notch: 13, box: 'h-10 pl-7 pr-3.5 gap-1', currency: 'text-xs', amount: 'text-2xl', hole: 'left-[13px] size-2' },
  lg: { notch: 20, box: 'h-16 pl-11 pr-5 gap-1.5', currency: 'text-lg', amount: 'text-5xl', hole: 'left-[20px] size-3' },
};

// Cartulina de precio: corte en punta a la izquierda y perforación.
// La sombra va en el contenedor (drop-shadow) porque clip-path recorta box-shadow.
export default function PriceTag({
  value,
  color,
  size = 'md',
  className = '',
}: {
  value: number | string;
  color: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <span className={`inline-flex drop-shadow-[0_2px_3px_rgba(20,21,19,0.22)] ${className}`}>
      <span
        className={`relative inline-flex items-center text-ink ${s.box}`}
        style={{
          backgroundColor: color,
          clipPath: `polygon(${s.notch}px 0, 100% 0, 100% 100%, ${s.notch}px 100%, 0 50%)`,
        }}
      >
        <span
          aria-hidden
          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ground ring-1 ring-ink/30 ${s.hole}`}
        />
        <span className={`condensed font-semibold ${s.currency}`}>S/</span>
        <span className={`condensed tabular font-black leading-none tracking-tight ${s.amount}`}>
          {formatPrice(value)}
        </span>
      </span>
    </span>
  );
}
