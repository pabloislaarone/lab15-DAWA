import Link from 'next/link';
import { primaryButton } from '@/lib/ui';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="condensed tabular text-7xl font-black leading-none">404</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">Este producto no está en el puesto</h1>
      <p className="mt-2 text-ink-soft">Puede que lo hayan eliminado o que el enlace esté mal escrito.</p>
      <Link href="/" className={`${primaryButton} mt-6`}>
        Volver al catálogo
      </Link>
    </div>
  );
}
