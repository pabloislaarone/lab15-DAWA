export default function Swatch({ color, className = 'size-2.5' }: { color: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 rounded-[2px] ring-1 ring-ink/20 ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}
