import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import PriceTag from '@/components/PriceTag';
import ProductImage from '@/components/ProductImage';
import Swatch from '@/components/Swatch';
import { categoryColor } from '@/lib/categoryColors';
import { getProduct } from '@/lib/data';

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

  const color = categoryColor(product.category);
  const backHref = product.category ? `/?categoryId=${product.category.id}` : '/';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Link
        href={backHref}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-ink"
      >
        <ArrowLeft className="size-4" strokeWidth={2.25} aria-hidden />
        {product.category ? `Volver a ${product.category.nombre}` : 'Volver al catálogo'}
      </Link>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="overflow-hidden rounded-[4px] border border-line bg-panel">
          <ProductImage src={product.imageUrl} alt={product.nombre} className="aspect-square w-full" />
        </div>

        <div className="flex flex-col">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
            {product.nombre}
          </h1>

          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-ink-soft">
            <Swatch color={color} />
            {product.category?.nombre ?? 'Sin categoría'}
          </p>

          <PriceTag value={product.precio} color={color} size="lg" className="mt-8" />

          <div className="mt-10 border-t border-line pt-6">
            <h2 className="text-sm font-semibold">Descripción</h2>
            <p className="mt-2 max-w-[65ch] leading-relaxed text-ink-soft">
              {product.descripcion || 'Este producto todavía no tiene descripción.'}
            </p>
          </div>

          <p className="tabular mt-6 text-xs text-ink-mute">Código de producto: {product.id}</p>
        </div>
      </div>
    </div>
  );
}
