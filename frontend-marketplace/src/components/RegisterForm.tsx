'use client';

import { startTransition, useActionState } from 'react';
import Link from 'next/link';
import { registerAction } from '@/actions/auth';
import { inputClass, labelClass, primaryButton } from '@/lib/ui';
import type { FormState } from '@/types/auth';
import Notice from './Notice';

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
        <label htmlFor="nombre" className={labelClass}>Nombre</label>
        <input id="nombre" type="text" name="nombre" required autoComplete="name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>Correo</label>
        <input id="email" type="email" name="email" required autoComplete="email" className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="password" className={labelClass}>Contraseña</label>
          <input id="password" type="password" name="password" required minLength={6} autoComplete="new-password" className={inputClass} />
        </div>
        <div>
          <label htmlFor="confirm" className={labelClass}>Repite la contraseña</label>
          <input id="confirm" type="password" name="confirm" required minLength={6} autoComplete="new-password" className={inputClass} />
        </div>
      </div>
      <p className="-mt-2 text-xs text-ink-mute">Mínimo 6 caracteres.</p>

      {state.error && <Notice tone="error">{state.error}</Notice>}

      <button type="submit" disabled={pending} className={`${primaryButton} w-full`}>
        {pending ? 'Creando tu cuenta…' : 'Crear cuenta'}
      </button>

      <p className="text-center text-sm text-ink-soft">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-semibold text-ink underline">
          Inicia sesión
        </Link>{' '}
        o{' '}
        <a href="/explorar" className="font-semibold text-ink underline">
          explora la tienda
        </a>
      </p>
    </form>
  );
}
