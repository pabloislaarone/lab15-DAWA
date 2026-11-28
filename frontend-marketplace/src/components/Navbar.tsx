import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { getSession } from '@/lib/session';
import { logoutAction } from '@/actions/auth';
import BrandPlate from './BrandPlate';
import NavLinks from './NavLinks';

// Letrero del puesto: franja naranja con la placa, navegación y sesión
export default async function Navbar() {
  const user = await getSession();
  const roleLabel = user?.role === 'ADMIN' ? 'Administrador' : 'Cliente';

  return (
    <header className="bg-sign text-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:h-16 sm:flex-nowrap sm:py-0 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <BrandPlate />
          {user && (
            <div className="hidden sm:block">
              <NavLinks isAdmin={user.role === 'ADMIN'} />
            </div>
          )}
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden text-right leading-tight sm:block">
              <p className="text-sm font-semibold">{user.nombre}</p>
              <p className="text-xs font-medium text-ink/75">
                {user.nombre === roleLabel ? user.email : roleLabel}
              </p>
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-ink/30 px-2.5 py-1.5 text-sm font-semibold transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-panel"
              >
                <LogOut className="size-4" strokeWidth={2.25} aria-hidden />
                <span className="hidden sm:inline">Salir</span>
                <span className="sr-only sm:hidden">Cerrar sesión</span>
              </button>
            </form>
          </div>
        ) : (
          <nav aria-label="Cuenta" className="flex items-center gap-1">
            <Link href="/login" className="rounded-[3px] px-3 py-1.5 text-sm font-semibold hover:bg-ink/10">
              Iniciar sesión
            </Link>
            <Link href="/register" className="rounded-[3px] bg-ink px-3 py-1.5 text-sm font-semibold text-panel hover:bg-[#2a2c28]">
              Crear cuenta
            </Link>
          </nav>
        )}

        {user && (
          <div className="-mx-1 w-full sm:hidden">
            <NavLinks isAdmin={user.role === 'ADMIN'} />
          </div>
        )}
      </div>
    </header>
  );
}
