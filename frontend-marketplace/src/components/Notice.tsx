import { CircleAlert, CircleCheck } from 'lucide-react';

export default function Notice({
  tone,
  children,
  className = '',
}: {
  tone: 'ok' | 'error';
  children: React.ReactNode;
  className?: string;
}) {
  const ok = tone === 'ok';
  const Icon = ok ? CircleCheck : CircleAlert;
  return (
    <div
      role={ok ? 'status' : 'alert'}
      className={`flex items-start gap-2.5 rounded-[4px] border px-3.5 py-2.5 text-sm ${
        ok ? 'border-ok/30 bg-ok-bg text-ok' : 'border-error/30 bg-error-bg text-error'
      } ${className}`}
    >
      <Icon className="mt-px size-4 shrink-0" strokeWidth={2.25} aria-hidden />
      <div>{children}</div>
    </div>
  );
}
