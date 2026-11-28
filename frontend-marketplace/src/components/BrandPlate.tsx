import Link from 'next/link';

// Placa del puesto: el nombre de la tienda como letrero de stand
export default function BrandPlate() {
  return (
    <Link
      href="/"
      className="condensed inline-flex items-center gap-2 rounded-[3px] bg-ink px-3 py-1.5 text-xl font-black uppercase leading-none tracking-tight text-panel transition-colors duration-200 hover:bg-[#2a2c28]"
    >
      Puesto
      <span className="tabular rounded-[2px] bg-sign px-1.5 py-0.5 text-ink">404</span>
    </Link>
  );
}
