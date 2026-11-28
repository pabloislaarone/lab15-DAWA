import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { EXPLORE_COOKIE } from '@/lib/constants';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 24 * 30,
};

// Botón "Explorar la tienda": guarda la elección y lleva a la tienda
export function GET(req: NextRequest) {
  const target = new URL('/', req.url);
  const categoryId = req.nextUrl.searchParams.get('categoryId');
  if (categoryId) target.searchParams.set('categoryId', categoryId);

  const res = NextResponse.redirect(target);
  res.cookies.set(EXPLORE_COOKIE, '1', cookieOptions);
  return res;
}

// Llamado por MarkExploring cuando alguien entra a la tienda por un enlace directo
export function POST() {
  const res = new NextResponse(null, { status: 204 });
  res.cookies.set(EXPLORE_COOKIE, '1', cookieOptions);
  return res;
}
