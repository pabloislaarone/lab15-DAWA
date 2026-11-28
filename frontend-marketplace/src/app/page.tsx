import Link from 'next/link';
import CategoryFilter from '@/components/CategoryFilter';
import Notice from '@/components/Notice';
import ProductCard from '@/components/ProductCard';
import { getCategories, getProducts } from '@/lib/data';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string; denied?: string }>;
}) {
  const { categoryId, denied } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(categoryId), getCategories()]);
  const current = categories.find((c) => String(c.id) === categoryId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {denied && (
        <Notice tone="error" className="mb-6">
          Tu cuenta es de cliente: la sección Administrar es solo para administradores.
        </Notice>
      )}

      <div className="mb-5 flex items-end justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {current ? current.nombre : 'Catálogo'}
        </h1>
        <p className="tabular shrink-0 whitespace-nowrap pb-1 text-sm text-ink-mute">
          {products.length} {products.length === 1 ? 'producto' : 'productos'}
        </p>
      </div>

      <div className="mb-8">
        <CategoryFilter categories={categories} selected={categoryId} />
      </div>

      {products.length === 0 ? (
        <div className="rounded-[4px] border border-dashed border-line bg-panel px-6 py-14 text-center">
          <p className="font-semibold">
            {current ? `Todavía no hay productos en ${current.nombre}.` : 'Todavía no hay productos en el catálogo.'}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            {current ? (
              <>
                Prueba otra categoría o{' '}
                <Link href="/" className="font-semibold text-ink underline">
                  mira todo el catálogo
                </Link>
                .
              </>
            ) : (
              'Cuando el administrador agregue productos, aparecerán aquí.'
            )}
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
