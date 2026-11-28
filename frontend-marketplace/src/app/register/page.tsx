import AuthCard from '@/components/AuthCard';
import RegisterForm from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <AuthCard title="Crea tu cuenta" intro="Con tu cuenta puedes revisar el catálogo completo y cada producto.">
      <RegisterForm />
    </AuthCard>
  );
}
