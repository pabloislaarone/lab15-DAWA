import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import MarkExploring from '@/components/MarkExploring';
import Notice from '@/components/Notice';
import ProductGrid from '@/components/ProductGrid';
import { categoryIcon } from '@/lib/categoryIcons';
import { getCategories, getProducts } from '@/lib/data';
import { needsExploreMark } from '@/lib/session';
import { discountPercent } from '@/lib/format';
import type { Category, Product } from '@/types/product';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1600&q=80';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string; q?: string; denied?: string }>;
}) {
  const { categoryId, q, denied } = await searchParams;
  const query = q?.trim() || undefined;
  const [products, categories, mark] = await Promise.all([
    getProducts({ categoryId, q: query }),
    getCategories(),
    needsExploreMark(),
  ]);

  const deniedNotice = (
    <>
      {mark && <MarkExploring />}
      {denied && (
        <Notice tone="error" className="mb-6">
          Tu cuenta es de cliente: la administración de productos es solo para administradores.
        </Notice>
      )}
    </>
  );

  if (categoryId || query) {
    return (
      <Listing
        products={products}
        categories={categories}
        categoryId={categoryId}
        query={query}
        notice={deniedNotice}
      />
    );
  }

  return <Home products={products} categories={categories} notice={deniedNotice} />;
}

function Home({
  products,
  categories,
  notice,
}: {
  products: Product[];
  categories: Category[];
  notice: React.ReactNode;
}) {
  const offers = products
    .filter((p) => discountPercent(p.precio, p.precioRegular) !== null)
    .sort((a, b) => discountPercent(b.precio, b.precioRegular)! - discountPercent(a.precio, a.precioRegular)!);

  const cocina = categories.find((c) => c.nombre === 'Cocina');
  const cocinaMax = Math.max(
    0,
    ...products
      .filter((p) => cocina && p.categoryId === cocina.id)
      .map((p) => discountPercent(p.precio, p.precioRegular) ?? 0)
  );
  const counts = new Map<number, number>();
  products.forEach((p) => p.categoryId && counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {notice}

      {/* Banner principal */}
      <section className="relative isolate overflow-hidden rounded-[10px] bg-night">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMAGE}
          alt="Cocina moderna con isla de mármol y electrodomésticos"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,20,42,0.92)_0%,rgba(8,20,42,0.78)_42%,rgba(8,20,42,0.15)_75%)]" />
        <div className="max-w-xl px-6 py-12 sm:px-10 sm:py-16 lg:py-20">
          <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-panel sm:text-5xl">
            Renueva tu cocina
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-panel/85 sm:text-lg">
            Cocinas a gas, microondas y licuadoras
            {cocinaMax > 0 ? (
              <>
                {' '}con hasta <span className="font-bold text-volt">{cocinaMax}% de descuento</span>.
              </>
            ) : (
              ' con precios en soles.'
            )}
          </p>
          <Link
            href={cocina ? `/?categoryId=${cocina.id}` : '/'}
            className="mt-8 inline-flex items-center gap-1.5 rounded-[6px] bg-volt px-5 py-3 text-sm font-bold text-night transition-colors duration-200 hover:bg-volt-deep"
          >
            Ver cocina
            <ChevronRight className="size-4" strokeWidth={2.5} aria-hidden />
          </Link>
        </div>
      </section>

      {/* Accesos por categoría */}
      {categories.length > 0 && (
        <section aria-labelledby="cats-title" className="mt-10">
          <h2 id="cats-title" className="text-xl font-bold tracking-tight sm:text-2xl">
            Compra por categoría
          </h2>
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {categories.map((c) => {
              const Icon = categoryIcon(c.nombre);
              const n = counts.get(c.id) ?? 0;
              return (
                <li key={c.id}>
                  <Link
                    href={`/?categoryId=${c.id}`}
                    className="group flex h-full flex-col items-center gap-2 rounded-[8px] border border-line bg-panel px-2 py-4 text-center transition-[border-color,box-shadow] duration-200 hover:border-night-soft/40 hover:shadow-[0_8px_20px_-12px_rgba(12,27,51,0.35)]"
                  >
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-shelf text-night transition-colors duration-200 group-hover:bg-volt">
                      <Icon className="size-6" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="text-sm font-semibold leading-tight text-ink">{c.nombre}</span>
                    <span className="tabular text-xs text-ink-mute">
                      {n} {n === 1 ? 'producto' : 'productos'}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {offers.length > 0 && (
        <section aria-labelledby="offers-title" className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 id="offers-title" className="text-xl font-bold tracking-tight sm:text-2xl">
              Ofertas de la semana
            </h2>
            <p className="tabular text-sm text-ink-mute">{offers.length} con descuento</p>
          </div>
          <div className="mt-4">
            <ProductGrid products={offers.slice(0, 4)} />
          </div>
        </section>
      )}

      <section aria-labelledby="all-title" className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 id="all-title" className="text-xl font-bold tracking-tight sm:text-2xl">
            Todos los productos
          </h2>
          <p className="tabular text-sm text-ink-mute">
            {products.length} {products.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>
        <div className="mt-4">
          {products.length === 0 ? (
            <EmptyState title="Todavía no hay productos en la tienda." hint="Cuando el administrador los agregue, aparecerán aquí." />
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </section>
    </div>
  );
}

function Listing({
  products,
  categories,
  categoryId,
  query,
  notice,
}: {
  products: Product[];
  categories: Category[];
  categoryId?: string;
  query?: string;
  notice: React.ReactNode;
}) {
  const current = categories.find((c) => String(c.id) === categoryId);
  const title = query ? `Resultados para “${query}”` : current?.nombre ?? 'Productos';

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {notice}

      <nav aria-label="Ruta" className="text-sm text-ink-mute">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:text-night hover:underline">Inicio</Link>
          </li>
          <li aria-hidden><ChevronRight className="size-3.5" /></li>
          <li className="font-semibold text-ink" aria-current="page">{query ? 'Búsqueda' : title}</li>
        </ol>
      </nav>

      <div className="mt-4 flex items-end justify-between gap-4">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        <p className="tabular shrink-0 pb-1 text-sm text-ink-mute">
          {products.length} {products.length === 1 ? 'producto' : 'productos'}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <h2 className="text-sm font-bold">Categorías</h2>
          <ul className="mt-3 space-y-0.5 text-sm">
            <li>
              <Link href="/" className="block rounded-[6px] px-3 py-2 text-ink-soft hover:bg-shelf hover:text-ink">
                Todo
              </Link>
            </li>
            {categories.map((c) => {
              const active = String(c.id) === categoryId;
              const Icon = categoryIcon(c.nombre);
              return (
                <li key={c.id}>
                  <Link
                    href={`/?categoryId=${c.id}`}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-2 rounded-[6px] px-3 py-2 transition-colors duration-200 ${
                      active ? 'bg-night font-semibold text-panel' : 'text-ink-soft hover:bg-shelf hover:text-ink'
                    }`}
                  >
                    <Icon className="size-4" strokeWidth={2} aria-hidden />
                    {c.nombre}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        <div>
          {products.length === 0 ? (
            query ? (
              <EmptyState
                title={`No encontramos productos para “${query}”.`}
                hint="Revisa la ortografía o prueba con una palabra más general, como “lavadora” o “televisor”."
              />
            ) : (
              <EmptyState
                title={`Todavía no hay productos en ${current?.nombre ?? 'esta categoría'}.`}
                hint="Prueba con otra categoría del menú."
              />
            )
          ) : (
            <ProductGrid products={products} columns={3} />
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="rounded-[8px] border border-dashed border-line bg-panel px-6 py-14 text-center">
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{hint}</p>
      <Link href="/" className="mt-4 inline-block text-sm font-semibold text-night-soft underline">
        Ver todos los productos
      </Link>
    </div>
  );
}
