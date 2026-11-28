import { jwtVerify } from 'jose';
import type { SessionUser } from '@/types/auth';

const secret = new TextEncoder().encode(process.env.JWT_SECRET || '');

// Verifica el JWT emitido por el backend (misma JWT_SECRET) y devuelve el usuario
export async function verifyToken(token?: string): Promise<SessionUser | null> {
  if (!token || !process.env.JWT_SECRET) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return {
      id: payload.id as number,
      nombre: payload.nombre as string,
      email: payload.email as string,
      role: payload.role as SessionUser['role'],
    };
  } catch {
    return null;
  }
}
