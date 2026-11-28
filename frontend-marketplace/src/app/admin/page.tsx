import AdminPanel from '@/components/AdminPanel';
import { getCategories, getProducts } from '@/lib/data';

export default async function AdminPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return <AdminPanel products={products} categories={categories} />;
}
