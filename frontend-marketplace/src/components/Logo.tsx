import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link
      href="/"
      aria-label="Voltio, ir al inicio"
      className={`inline-flex items-center gap-1.5 text-[26px] font-extrabold leading-none tracking-tight ${
        tone === 'light' ? 'text-panel' : 'text-night'
      }`}
    >
      <span className="inline-flex size-8 items-center justify-center rounded-full bg-volt text-night">
        <Zap className="size-[18px]" strokeWidth={2.5} fill="currentColor" aria-hidden />
      </span>
      voltio
    </Link>
  );
}
