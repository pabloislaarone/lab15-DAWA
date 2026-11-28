import AuthCard from '@/components/AuthCard';
import LoginForm from '@/components/LoginForm';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  return (
    <AuthCard title="Inicia sesión" intro="Entra con tu cuenta para ver el catálogo y los precios.">
      <LoginForm from={from || '/'} />
    </AuthCard>
  );
}
