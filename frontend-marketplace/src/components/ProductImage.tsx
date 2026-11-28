import { ImageOff } from 'lucide-react';

export default function ProductImage({
  src,
  alt,
  className = '',
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  if (!src) {
    return (
      <div className={`flex flex-col items-center justify-center gap-1.5 bg-shelf text-ink-mute ${className}`}>
        <ImageOff className="size-6" strokeWidth={1.75} aria-hidden />
        <span className="text-xs font-medium">Sin foto</span>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={`bg-shelf object-cover ${className}`} />;
}
