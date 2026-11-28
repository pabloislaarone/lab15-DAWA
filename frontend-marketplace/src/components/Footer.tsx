import Link from 'next/link';
import { getCategories } from '@/lib/data';
import Logo from './Logo';

export default async function Footer() {
  const categories = await getCategories();

  return (
    <footer className="mt-16 bg-night text-panel/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed">
            Electrodomésticos para la casa con precios en soles: refrigeración, lavado, cocina, televisores,
            audio y climatización.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold text-panel">Categorías</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/?categoryId=${c.id}`} className="hover:text-volt hover:underline">
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-panel">Mi cuenta</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/login" className="hover:text-volt hover:underline">Iniciar sesión</Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-volt hover:underline">Crear cuenta</Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-volt hover:underline">Administración</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-panel/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 text-xs sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Voltio. Tienda de demostración: los productos y precios son de ejemplo.</p>
          <p>Laboratorio 15 · Desarrollo de Aplicaciones Web Avanzado · TECSUP</p>
        </div>
      </div>
    </footer>
  );
}
