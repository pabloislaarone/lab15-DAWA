import type { Product } from '@/types/product';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, columns = 4 }: { products: Product[]; columns?: 3 | 4 }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 ${columns === 4 ? 'xl:grid-cols-4' : ''}`}
    >
      {products.map((p) => (
        <li key={p.id} className="flex">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
