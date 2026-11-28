import { Zap } from 'lucide-react';
import ExplorePanel from '@/components/ExplorePanel';
import LoginForm from '@/components/LoginForm';
import { getCategories } from '@/lib/data';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const categories = await getCategories();
  // Si viene de /admin no se ofrece explorar: necesita iniciar sesión
  const fromAdmin = from?.startsWith('/admin');

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className={`grid gap-6 ${fromAdmin ? 'mx-auto max-w-md' : 'md:grid-cols-2'}`}>
        <div className="rounded-[10px] border border-line bg-panel p-6 shadow-[0_12px_32px_-18px_rgba(12,27,51,0.35)] sm:p-8">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-volt text-night">
            <Zap className="size-5" strokeWidth={2.5} fill="currentColor" aria-hidden />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Inicia sesión</h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            {fromAdmin ? 'La administración es solo para cuentas de administrador.' : 'Entra con tu cuenta de Voltio.'}
          </p>
          <div className="mt-6">
            <LoginForm from={from || '/'} />
          </div>
        </div>

        {!fromAdmin && <ExplorePanel categories={categories} />}
      </div>
    </div>
  );
}
