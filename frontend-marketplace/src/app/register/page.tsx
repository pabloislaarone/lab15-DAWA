import AuthCard from '@/components/AuthCard';
import RegisterForm from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <AuthCard title="Crea tu cuenta" intro="Regístrate en Voltio en menos de un minuto.">
      <RegisterForm />
    </AuthCard>
  );
}
