import { Search } from 'lucide-react';

// Formulario GET normal: funciona sin JavaScript y deja la búsqueda en la URL (?q=)
export default function SearchBar({ defaultValue = '' }: { defaultValue?: string }) {
  return (
    <form action="/" method="get" role="search" className="flex w-full">
      <label htmlFor="q" className="sr-only">Buscar productos</label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="¿Qué estás buscando? Ej. lavadora, televisor 55"
        className="h-11 min-w-0 flex-1 rounded-l-[6px] border-0 bg-panel px-4 text-[15px] text-ink placeholder:text-ink-mute focus:outline-none focus:ring-2 focus:ring-inset focus:ring-volt"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="inline-flex h-11 w-12 shrink-0 items-center justify-center rounded-r-[6px] bg-volt text-night transition-colors duration-200 hover:bg-volt-deep"
      >
        <Search className="size-5" strokeWidth={2.5} aria-hidden />
      </button>
    </form>
  );
}
