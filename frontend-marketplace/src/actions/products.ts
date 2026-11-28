'use server';

import { revalidatePath } from 'next/cache';
import { apiFetch } from '@/lib/api';
import { getSession } from '@/lib/session';
import type { Product } from '@/types/product';

export interface ProductInput {
  nombre: string;
  precio: number;
  descripcion?: string;
  categoryId: number | null;
  imageUrl?: string;
  marca?: string;
  precioRegular?: number | null;
}

export interface ActionResult {
  ok: boolean;
  message: string;
}

async function ensureAdmin(): Promise<ActionResult | null> {
  const user = await getSession();
  if (!user || user.role !== 'ADMIN') {
    return { ok: false, message: 'No tienes permisos para realizar esta acción' };
  }
  return null;
}

export async function saveProduct(input: ProductInput, id?: number): Promise<ActionResult> {
  const denied = await ensureAdmin();
  if (denied) return denied;

  try {
    const { ok, body } = await apiFetch<Product>(id ? `/products/${id}` : '/products', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(input),
    });
    if (ok) revalidatePath('/', 'layout');
    return { ok, message: body.message };
  } catch {
    return { ok: false, message: 'No se pudo conectar con el servidor' };
  }
}

export async function deleteProduct(id: number): Promise<ActionResult> {
  const denied = await ensureAdmin();
  if (denied) return denied;

  try {
    const { ok, body } = await apiFetch<null>(`/products/${id}`, { method: 'DELETE' });
    if (ok) revalidatePath('/', 'layout');
    return { ok, message: body.message };
  } catch {
    return { ok: false, message: 'No se pudo conectar con el servidor' };
  }
}
