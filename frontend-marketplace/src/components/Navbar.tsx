import Link from 'next/link';
import { getSession } from '@/lib/session';
import { logoutAction } from '@/actions/auth';

export default async function Navbar() {
  const user = await getSession();

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            ProductStore
          </Link>

          {user ? (
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Productos
              </Link>
              {user.role === 'ADMIN' && (
                <Link href="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Admin
                </Link>
              )}
              <span className="text-sm text-gray-500">
                {user.nombre} · {user.role}
              </span>
              <form action={logoutAction}>
                <button type="submit" className="text-sm text-red-600 hover:text-red-800">
                  Cerrar sesión
                </button>
              </form>
            </div>
          ) : (
            <div className="flex gap-6">
              <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors">
                Iniciar sesión
              </Link>
              <Link href="/register" className="text-gray-600 hover:text-gray-900 transition-colors">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
