import { Suspense } from 'react';
import Link from 'next/link';
import { LogOut, Settings2, UserRound } from 'lucide-react';
import { getSession } from '@/lib/session';
import { getCategories } from '@/lib/data';
import { logoutAction } from '@/actions/auth';
import CategoryNav from './CategoryNav';
import Logo from './Logo';
import SearchBar from './SearchBar';

export default async function Navbar() {
  const [user, categories] = await Promise.all([getSession(), getCategories()]);

  return (
    <header>
      {/* Barra superior */}
      <div className="bg-night-deep text-[13px] text-panel/80">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="truncate">Tienda de demostración · Laboratorio 15 DAWA</p>
          {user ? (
            <p className="hidden shrink-0 sm:block">
              Sesión como <span className="font-semibold text-panel">{user.email}</span>
            </p>
          ) : (
            <p className="hidden shrink-0 sm:block">
              <Link href="/register" className="font-semibold text-volt hover:underline">
                Crea tu cuenta
              </Link>{' '}
              y guarda tu sesión
            </p>
          )}
        </div>
      </div>

      {/* Cabecera principal */}
      <div className="bg-night">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 px-4 py-3.5 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-8 lg:px-8">
          <Logo />

          <div className="col-span-2 row-start-2 md:col-span-1 md:row-start-1 md:col-start-2">
            <SearchBar />
          </div>

          <div className="flex items-center justify-end gap-2 text-panel md:col-start-3">
            {user ? (
              <>
                {user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 rounded-[6px] bg-volt px-3 py-2 text-sm font-bold text-night transition-colors duration-200 hover:bg-volt-deep"
                  >
                    <Settings2 className="size-4" strokeWidth={2.5} aria-hidden />
                    <span className="hidden sm:inline">Administrar</span>
                    <span className="sr-only sm:hidden">Administrar productos</span>
                  </Link>
                )}
                <div className="hidden items-center gap-2 pl-1 lg:flex">
                  <UserRound className="size-5 text-volt" strokeWidth={2.25} aria-hidden />
                  <div className="leading-tight">
                    <p className="text-xs text-panel/70">Hola,</p>
                    <p className="max-w-[10rem] truncate text-sm font-semibold">{user.nombre}</p>
                  </div>
                </div>
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-2 text-sm font-semibold text-panel/85 transition-colors duration-200 hover:bg-panel/10 hover:text-panel"
                  >
                    <LogOut className="size-4" strokeWidth={2.25} aria-hidden />
                    <span className="hidden sm:inline">Salir</span>
                    <span className="sr-only sm:hidden">Cerrar sesión</span>
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-[6px] px-2 py-1.5 transition-colors duration-200 hover:bg-panel/10"
              >
                <UserRound className="size-5 text-volt" strokeWidth={2.25} aria-hidden />
                <span className="leading-tight">
                  <span className="block text-xs text-panel/70">Hola,</span>
                  <span className="block text-sm font-semibold">Inicia sesión</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="h-11 border-b border-line bg-panel" />}>
        <CategoryNav categories={categories} />
      </Suspense>
    </header>
  );
}
