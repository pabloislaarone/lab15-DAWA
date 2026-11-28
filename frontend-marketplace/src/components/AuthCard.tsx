import { Zap } from 'lucide-react';

// Contenedor de las pantallas de acceso
export default function AuthCard({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:py-16">
      <div className="rounded-[10px] border border-line bg-panel p-6 shadow-[0_12px_32px_-18px_rgba(12,27,51,0.35)] sm:p-8">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-volt text-night">
          <Zap className="size-5" strokeWidth={2.5} fill="currentColor" aria-hidden />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-1.5 text-sm text-ink-soft">{intro}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
