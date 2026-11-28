import Link from 'next/link';
import CategoryFilter from '@/components/CategoryFilter';
import { getCategories, getProducts } from '@/lib/data';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string; denied?: string }>;
}) {
  const { categoryId, denied } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(categoryId), getCategories()]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Productos</h1>

      {denied && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          No tienes permisos para acceder a la administración.
        </div>
      )}

      <CategoryFilter categories={categories} selected={categoryId} />

      {products.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No hay productos disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {product.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={product.imageUrl} alt={product.nombre} className="w-full h-48 object-cover" />
              ) : (
                <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                  Sin imagen
                </div>
              )}
              <div className="p-6">
                {product.category && (
                  <span className="text-xs uppercase tracking-wide text-gray-500">
                    {product.category.nombre}
                  </span>
                )}
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{product.nombre}</h2>
                <p className="text-2xl font-bold text-gray-900 mb-3">S/ {product.precio}</p>
                {product.descripcion && (
                  <p className="text-gray-600 text-sm line-clamp-2">{product.descripcion}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
