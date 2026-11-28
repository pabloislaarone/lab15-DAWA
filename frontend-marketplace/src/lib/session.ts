import 'server-only';
import { cookies } from 'next/headers';
import { EXPLORE_COOKIE, TOKEN_COOKIE } from './constants';
import { verifyToken } from './jwt';

export async function getToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

export async function getSession() {
  return verifyToken(await getToken());
}

// Visitante sin sesión que todavía no eligió explorar la tienda
export async function needsExploreMark() {
  const store = await cookies();
  return !store.has(EXPLORE_COOKIE) && !(await getSession());
}
