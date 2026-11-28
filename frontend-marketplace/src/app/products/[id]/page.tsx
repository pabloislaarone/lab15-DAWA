import Link from 'next/link';
import { notFound } from 'next/navigation';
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-block mb-6 text-gray-600 hover:text-gray-900 transition-colors"
      >
        ← Volver a productos
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        {product.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.imageUrl} alt={product.nombre} className="w-full max-h-96 object-cover" />
        )}

        <div className="p-8">
          {product.category && (
            <span className="text-xs uppercase tracking-wide text-gray-500">
              {product.category.nombre}
            </span>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.nombre}</h1>

          <div className="text-3xl font-bold text-gray-900 mb-6">S/ {product.precio}</div>

          {product.descripcion && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h2>
              <p className="text-gray-600 leading-relaxed">{product.descripcion}</p>
            </div>
          )}

          <div className="pt-6 border-t border-gray-200 text-sm text-gray-500">
            ID del producto: {product.id}
          </div>
        </div>
      </div>
    </div>
  );
}
