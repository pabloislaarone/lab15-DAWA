export const API_URL =
  process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const TOKEN_COOKIE = 'token';

// Páginas permitidas por rol (matriz de la tarea)
export const ROLE_PAGES = {
  CUSTOMER: ['/', '/products/[id]'],
  ADMIN: ['/', '/products/[id]', '/admin'],
} as const;
