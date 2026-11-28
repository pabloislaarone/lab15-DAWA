import 'server-only';
import { cookies } from 'next/headers';
import { TOKEN_COOKIE } from './constants';
import { verifyToken } from './jwt';

export async function getToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

export async function getSession() {
  return verifyToken(await getToken());
}
