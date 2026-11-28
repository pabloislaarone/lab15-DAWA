import Link from 'next/link';
import type { Category } from '@/types/product';

export default function CategoryFilter({
  categories,
  selected,
}: {
  categories: Category[];
  selected?: string;
}) {
  const base = 'px-4 py-1.5 rounded-full border text-sm transition-colors';
  const active = 'bg-gray-900 text-white border-gray-900';
  const inactive = 'bg-white text-gray-700 border-gray-300 hover:border-gray-900';

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <Link href="/" className={`${base} ${!selected ? active : inactive}`}>
        Todas
      </Link>
      {categories.map((c) => (
        <Link
          key={c.id}
          href={`/?categoryId=${c.id}`}
          className={`${base} ${selected === String(c.id) ? active : inactive}`}
        >
          {c.nombre}
        </Link>
      ))}
    </div>
  );
}
