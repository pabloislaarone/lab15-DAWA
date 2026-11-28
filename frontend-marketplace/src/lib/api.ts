import 'server-only';
import { API_URL } from './constants';
import { getToken } from './session';
import type { ApiResponse } from '@/types/product';

// fetch al backend enviando el JWT guardado en la cookie
export async function apiFetch<T>(path: string, init: RequestInit = {}) {
  const token = await getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
  const body: ApiResponse<T> = await res.json();
  return { ok: res.ok, status: res.status, body };
}
