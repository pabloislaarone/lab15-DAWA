'use client';

import { startTransition, useActionState } from 'react';
import Link from 'next/link';
import { loginAction } from '@/actions/auth';
import type { FormState } from '@/types/auth';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-900';

export default function LoginForm({ from }: { from: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});

  // Se envía manualmente para que React no limpie el formulario si hay un error
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => action(formData));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="from" value={from} />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input type="email" name="email" required autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
        <input type="password" name="password" required autoComplete="current-password" className={inputClass} />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-gray-900 text-white py-2 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-60"
      >
        {pending ? 'Ingresando...' : 'Iniciar sesión'}
      </button>

      <p className="text-sm text-center text-gray-600">
        ¿No tienes cuenta?{' '}
        <Link href="/register" className="text-gray-900 font-medium hover:underline">
          Regístrate
        </Link>
      </p>
    </form>
  );
}
