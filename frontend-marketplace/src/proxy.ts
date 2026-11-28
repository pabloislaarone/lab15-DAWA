import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { TOKEN_COOKIE } from '@/lib/constants';
import { verifyToken } from '@/lib/jwt';

const AUTH_PAGES = ['/login', '/register'];

// Matriz de la tarea:
//   público (sin sesión): "/", "/products/[id]"
//   CUSTOMER:             "/", "/products/[id]"
//   ADMIN:                "/", "/products/[id]", "/admin"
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
  }

  // Token vencido en una página pública: se limpia la cookie y se sigue navegando
  if (token && !user) {
    const res = NextResponse.next();
    res.cookies.delete(TOKEN_COOKIE);
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
