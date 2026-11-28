'use client';

import { startTransition, useActionState } from 'react';
import Link from 'next/link';
import { registerAction } from '@/actions/auth';
import type { FormState } from '@/types/auth';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-900';

export default function RegisterForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(registerAction, {});

  // Se envía manualmente para que React no limpie el formulario si hay un error
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => action(formData));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
        <input type="text" name="nombre" required autoComplete="name" className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input type="email" name="email" required autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
        <input type="password" name="password" required minLength={6} autoComplete="new-password" className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
        <input type="password" name="confirm" required minLength={6} autoComplete="new-password" className={inputClass} />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-gray-900 text-white py-2 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-60"
      >
        {pending ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>

      <p className="text-sm text-center text-gray-600">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-gray-900 font-medium hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
