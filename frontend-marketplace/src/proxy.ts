import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { TOKEN_COOKIE } from '@/lib/constants';
import { verifyToken } from '@/lib/jwt';

const AUTH_PAGES = ['/login', '/register'];

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const user = await verifyToken(req.cookies.get(TOKEN_COOKIE)?.value);
  const isAuthPage = AUTH_PAGES.includes(pathname);

  // Login y registro: si ya hay sesión, se manda al inicio
  if (isAuthPage) {
    return user ? NextResponse.redirect(new URL('/', req.url)) : NextResponse.next();
  }

  // Sin sesión (o token vencido): al login
  if (!user) {
    const url = new URL('/login', req.url);
    if (pathname !== '/') url.searchParams.set('from', pathname);
    const res = NextResponse.redirect(url);
    res.cookies.delete(TOKEN_COOKIE);
    return res;
  }

  // /admin solo para ADMIN; CUSTOMER solo puede ver "/" y "/products/[id]"
  if (pathname.startsWith('/admin') && user.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/?denied=1', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
