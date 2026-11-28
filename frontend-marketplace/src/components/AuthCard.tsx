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
      <div className="rounded-[4px] border border-line bg-panel p-6 shadow-[0_10px_30px_-18px_rgba(20,21,19,0.35)] sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1.5 text-sm text-ink-soft">{intro}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
