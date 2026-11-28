import Link from 'next/link';
import { primaryButton } from '@/lib/ui';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="tabular text-7xl font-extrabold leading-none text-night">404</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">No encontramos este producto</h1>
      <p className="mt-2 text-ink-soft">Puede que ya no esté en la tienda o que el enlace esté mal escrito.</p>
      <Link href="/" className={`${primaryButton} mt-6`}>
        Ir al inicio
      </Link>
    </div>
  );
}
