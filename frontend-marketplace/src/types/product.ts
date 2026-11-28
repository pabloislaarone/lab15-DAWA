export interface Category {
  id: number;
  nombre: string;
}

export interface Product {
  id: number;
  nombre: string;
  marca?: string | null;
  precio: number | string;
  precioRegular?: number | string | null;
  descripcion?: string;
  categoryId?: number | null;
  imageUrl?: string | null;
  category?: Category | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
