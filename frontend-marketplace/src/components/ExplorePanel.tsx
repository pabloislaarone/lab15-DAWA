import { ArrowRight } from 'lucide-react';
import { categoryIcon } from '@/lib/categoryIcons';
import type { Category } from '@/types/product';

const IMAGE = 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80';

// Alternativa al login: entrar a la tienda sin cuenta.
// Se usa <a> y no <Link>: /explorar guarda una cookie y no debe precargarse.
export default function ExplorePanel({ categories }: { categories: Category[] }) {
  return (
    <section
      aria-labelledby="explore-title"
      className="relative isolate flex flex-col overflow-hidden rounded-[10px] bg-night text-panel"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGE} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,20,42,0.55)_0%,rgba(8,20,42,0.92)_55%)]" />

      <div className="mt-auto p-6 sm:p-8">
        <h2 id="explore-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          ¿Solo quieres mirar?
        </h2>
        <p className="mt-2 max-w-sm text-panel/85">
          Explora la tienda sin crear una cuenta: refrigeradoras, lavadoras, televisores y más, con sus precios y ofertas.
        </p>

        <a
          href="/explorar"
          className="mt-6 inline-flex items-center gap-2 rounded-[6px] bg-volt px-5 py-3 text-sm font-bold text-night transition-colors duration-200 hover:bg-volt-deep"
        >
          Explorar la tienda
          <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
        </a>

        {categories.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Ir directo a una categoría">
            {categories.map((c) => {
              const Icon = categoryIcon(c.nombre);
              return (
                <li key={c.id}>
                  <a
                    href={`/explorar?categoryId=${c.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-panel/25 bg-panel/10 px-3 py-1.5 text-xs font-semibold text-panel transition-colors duration-200 hover:border-volt hover:bg-volt hover:text-night"
                  >
                    <Icon className="size-3.5" strokeWidth={2} aria-hidden />
                    {c.nombre}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
