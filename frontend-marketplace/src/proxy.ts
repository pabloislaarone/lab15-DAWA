import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { EXPLORE_COOKIE, TOKEN_COOKIE } from '@/lib/constants';
import { verifyToken } from '@/lib/jwt';

const AUTH_PAGES = ['/login', '/register'];

// Matriz de la tarea:
//   público (sin sesión): "/", "/products/[id]"
//   CUSTOMER:             "/", "/products/[id]"
//   ADMIN:                "/", "/products/[id]", "/admin"
// La primera visita sin sesión a "/" muestra el login con la opción "Explorar la tienda".
// Quien llega por un enlace a un producto, categoría o búsqueda entra directo (ver MarkExploring).
export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(TOKEN_COOKIE)?.value;
  const user = await verifyToken(token);

  // Login y registro: si ya hay sesión, se manda al inicio
  if (AUTH_PAGES.includes(pathname)) {
    return user ? NextResponse.redirect(new URL('/', req.url)) : NextResponse.next();
  }

  if (pathname.startsWith('/admin')) {
    // Sin sesión (o token vencido): al login y luego de vuelta a /admin
    if (!user) {
      const url = new URL('/login', req.url);
      url.searchParams.set('from', pathname);
      const res = NextResponse.redirect(url);
      if (token) res.cookies.delete(TOKEN_COOKIE);
      return res;
    }
    // CUSTOMER no puede entrar a /admin
    if (user.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/?denied=1', req.url));
    }
    return NextResponse.next();
  }

  const exploring = req.cookies.has(EXPLORE_COOKIE);

  // Primera visita sin sesión a la portada: primero el login
  if (!user && !exploring && pathname === '/' && req.nextUrl.search === '') {
    const res = NextResponse.redirect(new URL('/login', req.url));
    if (token) res.cookies.delete(TOKEN_COOKIE);
    return res;
  }

  const res = NextResponse.next();
  // Token vencido en una página pública: se limpia la cookie y se sigue navegando
  if (token && !user) res.cookies.delete(TOKEN_COOKIE);
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
