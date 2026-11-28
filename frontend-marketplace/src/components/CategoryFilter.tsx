import Link from 'next/link';
import { categoryColor } from '@/lib/categoryColors';
import type { Category } from '@/types/product';
import Swatch from './Swatch';

// Chips de categoría con el color de su cartulina
export default function CategoryFilter({
  categories,
  selected,
}: {
  categories: Category[];
  selected?: string;
}) {
  const base =
    'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors duration-200';

  return (
    <nav aria-label="Filtrar por categoría" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        <li>
          <Link
            href="/"
            aria-current={!selected ? 'page' : undefined}
            className={`${base} ${
              !selected ? 'border-ink bg-ink text-panel' : 'border-line bg-panel text-ink hover:border-ink'
            }`}
          >
            Todas
          </Link>
        </li>
        {categories.map((c) => {
          const active = selected === String(c.id);
          const color = categoryColor(c);
          return (
            <li key={c.id}>
              <Link
                href={`/?categoryId=${c.id}`}
                aria-current={active ? 'page' : undefined}
                className={`${base} ${active ? 'border-ink text-ink' : 'border-line bg-panel text-ink hover:border-ink'}`}
                style={active ? { backgroundColor: color } : undefined}
              >
                {!active && <Swatch color={color} />}
                {c.nombre}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
