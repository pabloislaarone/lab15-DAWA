'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { API_URL, TOKEN_COOKIE } from '@/lib/constants';
import { verifyToken } from '@/lib/jwt';
import type { ApiResponse } from '@/types/product';
import type { AuthResponse, FormState } from '@/types/auth';

// Devuelve un mensaje si el frontend no puede validar el token del backend
async function checkToken(token: string) {
  if (!process.env.JWT_SECRET) return 'Falta la variable JWT_SECRET en el frontend';
  if (!(await verifyToken(token))) return 'El JWT_SECRET del frontend no coincide con el del backend';
  return null;
}

async function saveSession(token: string) {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24, // 1 día, igual que el JWT
  });
}

async function postAuth(path: string, payload: object) {
  try {
    const res = await fetch(`${API_URL}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    return (await res.json()) as ApiResponse<AuthResponse | null>;
  } catch {
    return { success: false, message: 'No se pudo conectar con el servidor', data: null };
  }
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const from = String(formData.get('from') || '/');

  if (!email || !password) return { error: 'Ingresa tu email y contraseña' };

  const result = await postAuth('login', { email, password });
  if (!result.success || !result.data) return { error: result.message };

  const tokenError = await checkToken(result.data.token);
  if (tokenError) return { error: tokenError };

  await saveSession(result.data.token);
  redirect(from.startsWith('/') ? from : '/');
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const nombre = String(formData.get('nombre') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const confirm = String(formData.get('confirm') || '');

  if (!nombre || !email || !password) return { error: 'Completa todos los campos' };
  if (password.length < 6) return { error: 'La contraseña debe tener al menos 6 caracteres' };
  if (password !== confirm) return { error: 'Las contraseñas no coinciden' };

  const result = await postAuth('register', { nombre, email, password });
  if (!result.success || !result.data) return { error: result.message };

  const tokenError = await checkToken(result.data.token);
  if (tokenError) return { error: tokenError };

  await saveSession(result.data.token);
  redirect('/');
}

export async function logoutAction() {
  (await cookies()).delete(TOKEN_COOKIE);
  redirect('/login');
}
