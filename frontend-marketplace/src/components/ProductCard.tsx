import Link from 'next/link';
import type { Product } from '@/types/product';
import DiscountBadge from './DiscountBadge';
import Price from './Price';
import ProductImage from './ProductImage';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex w-full flex-col overflow-hidden rounded-[8px] border border-line bg-panel transition-[border-color,box-shadow] duration-200 ease-out hover:border-night-soft/40 hover:shadow-[0_10px_24px_-12px_rgba(12,27,51,0.35)]"
    >
      <div className="relative overflow-hidden">
        <ProductImage
          src={product.imageUrl}
          alt={product.nombre}
          className="aspect-square w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <DiscountBadge precio={product.precio} precioRegular={product.precioRegular} className="absolute left-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink group-hover:text-night-soft group-hover:underline">
          {product.nombre}
        </h3>
        <p className="mt-1 text-[13px] text-ink-mute">
          {product.marca ?? 'Sin marca'}
          {product.category ? ` · ${product.category.nombre}` : ''}
        </p>
        <div className="mt-auto pt-4">
          <Price precio={product.precio} precioRegular={product.precioRegular} />
        </div>
      </div>
    </Link>
  );
}
