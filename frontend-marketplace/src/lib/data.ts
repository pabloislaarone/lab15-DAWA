import 'server-only';
import { apiFetch } from './api';
import type { Category, Product } from '@/types/product';

export async function getProducts(filters: { categoryId?: string; q?: string } = {}): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    if (filters.categoryId) params.set('categoryId', filters.categoryId);
    if (filters.q) params.set('q', filters.q);
    const query = params.size ? `?${params}` : '';
    const { ok, body } = await apiFetch<Product[]>(`/products${query}`);
    return ok && body.success ? body.data : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getProduct(id: string): Promise<Product | null> {
  try {
    const { ok, body } = await apiFetch<Product>(`/products/${id}`);
    return ok && body.success ? body.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const { ok, body } = await apiFetch<Category[]>('/categories');
    return ok && body.success ? body.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}
