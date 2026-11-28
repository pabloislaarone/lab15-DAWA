import Link from 'next/link';
import { categoryColor } from '@/lib/categoryColors';
import type { Product } from '@/types/product';
import PriceTag from './PriceTag';
import ProductImage from './ProductImage';
import Swatch from './Swatch';

export default function ProductCard({ product }: { product: Product }) {
  const color = categoryColor(product.category);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-[4px] border border-line bg-panel transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-[0_8px_20px_-8px_rgba(20,21,19,0.25)]"
    >
      <div className="relative">
        <ProductImage src={product.imageUrl} alt={product.nombre} className="aspect-[4/3] w-full" />
        <PriceTag value={product.precio} color={color} className="absolute -bottom-4 left-3" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 pb-4 pt-7">
        <h2 className="text-[15px] font-semibold leading-snug text-ink group-hover:underline">
          {product.nombre}
        </h2>
        {product.descripcion && (
          <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">{product.descripcion}</p>
        )}
        <p className="mt-auto flex items-center gap-1.5 pt-1 text-xs font-medium text-ink-mute">
          <Swatch color={color} className="size-2" />
          {product.category?.nombre ?? 'Sin categoría'}
        </p>
      </div>
    </Link>
  );
}
