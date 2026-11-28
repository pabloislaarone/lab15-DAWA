'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import type { Category } from '@/types/product';

export default function CategoryNav({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const current = pathname === '/' ? params.get('categoryId') : null;
  const onHome = pathname === '/' && !current && !params.get('q');

  const item = (active: boolean) =>
    `relative inline-flex h-11 items-center whitespace-nowrap px-3 text-sm font-semibold transition-colors duration-200 ${
      active
        ? 'text-night after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-volt-deep'
        : 'text-ink-soft hover:text-night'
    }`;

  return (
    <nav aria-label="Categorías" className="border-b border-line bg-panel">
      <ul className="mx-auto flex max-w-7xl overflow-x-auto px-2 sm:px-4 lg:px-6">
        <li>
          <Link href="/" className={item(onHome)} aria-current={onHome ? 'page' : undefined}>
            Todo
          </Link>
        </li>
        {categories.map((c) => {
          const active = current === String(c.id);
          return (
            <li key={c.id}>
              <Link
                href={`/?categoryId=${c.id}`}
                className={item(active)}
                aria-current={active ? 'page' : undefined}
              >
                {c.nombre}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
