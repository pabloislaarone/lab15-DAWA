'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLinks({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const links = [
    { href: '/', label: 'Catálogo', active: pathname === '/' || pathname.startsWith('/products') },
    ...(isAdmin ? [{ href: '/admin', label: 'Administrar', active: pathname.startsWith('/admin') }] : []),
  ];

  return (
    <nav aria-label="Principal" className="flex items-center gap-1">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={l.active ? 'page' : undefined}
          className={`rounded-[3px] px-3 py-1.5 text-sm font-semibold transition-colors duration-200 ${
            l.active ? 'bg-ink text-panel' : 'text-ink hover:bg-ink/10'
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
