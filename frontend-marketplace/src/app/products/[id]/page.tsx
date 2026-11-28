import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import DiscountBadge from '@/components/DiscountBadge';
import MarkExploring from '@/components/MarkExploring';
import Price from '@/components/Price';
import ProductGrid from '@/components/ProductGrid';
import ProductImage from '@/components/ProductImage';
import { getProduct, getProducts } from '@/lib/data';
import { needsExploreMark } from '@/lib/session';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  const mark = await needsExploreMark();
  const related = product.category
    ? (await getProducts({ categoryId: String(product.category.id) })).filter((p) => p.id !== product.id).slice(0, 4)
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {mark && <MarkExploring />}
      <nav aria-label="Ruta" className="text-sm text-ink-mute">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:text-night hover:underline">Inicio</Link>
          </li>
          {product.category && (
            <>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li>
                <Link href={`/?categoryId=${product.category.id}`} className="hover:text-night hover:underline">
                  {product.category.nombre}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden><ChevronRight className="size-3.5" /></li>
          <li className="line-clamp-1 font-semibold text-ink" aria-current="page">{product.nombre}</li>
        </ol>
      </nav>

      <div className="mt-5 grid gap-6 rounded-[10px] border border-line bg-panel p-4 sm:p-6 md:grid-cols-2 md:gap-10 lg:p-8">
        <div className="relative overflow-hidden rounded-[8px]">
          <ProductImage src={product.imageUrl} alt={product.nombre} className="aspect-square w-full" />
          <DiscountBadge
            precio={product.precio}
            precioRegular={product.precioRegular}
            className="absolute left-3 top-3 px-2.5 py-1.5 text-sm"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-3xl">
            {product.nombre}
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            <span className="font-semibold text-night-soft">{product.marca ?? 'Sin marca'}</span>
            <span className="tabular text-ink-mute"> · Código VT-{String(product.id).padStart(5, '0')}</span>
          </p>

          <div className="mt-6 rounded-[8px] bg-ground p-5">
            <Price precio={product.precio} precioRegular={product.precioRegular} size="lg" showSavings />
          </div>

          <div className="mt-8">
            <h2 className="text-base font-bold">Descripción</h2>
            <p className="mt-2 max-w-[65ch] leading-relaxed text-ink-soft">
              {product.descripcion || 'Este producto todavía no tiene descripción.'}
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-line bg-line text-sm">
            <div className="bg-panel p-3">
              <dt className="text-ink-mute">Marca</dt>
              <dd className="font-semibold">{product.marca ?? '—'}</dd>
            </div>
            <div className="bg-panel p-3">
              <dt className="text-ink-mute">Categoría</dt>
              <dd className="font-semibold">{product.category?.nombre ?? 'Sin categoría'}</dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-12">
          <h2 id="related-title" className="text-xl font-bold tracking-tight sm:text-2xl">
            Más en {product.category?.nombre}
          </h2>
          <div className="mt-4">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
