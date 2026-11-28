'use client';

import { startTransition, useActionState } from 'react';
import Link from 'next/link';
import { loginAction } from '@/actions/auth';
import { inputClass, labelClass, primaryButton } from '@/lib/ui';
import type { FormState } from '@/types/auth';
import Notice from './Notice';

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
        <label htmlFor="email" className={labelClass}>Correo</label>
        <input id="email" type="email" name="email" required autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>Contraseña</label>
        <input id="password" type="password" name="password" required autoComplete="current-password" className={inputClass} />
      </div>

      {state.error && <Notice tone="error">{state.error}</Notice>}

      <button type="submit" disabled={pending} className={`${primaryButton} w-full`}>
        {pending ? 'Entrando…' : 'Iniciar sesión'}
      </button>

      <p className="text-center text-sm text-ink-soft">
        ¿Primera vez aquí?{' '}
        <Link href="/register" className="font-semibold text-ink underline">
          Crea una cuenta
        </Link>
      </p>
    </form>
  );
}
