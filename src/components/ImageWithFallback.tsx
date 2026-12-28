import { useState } from 'react';
import { Package } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  scale?: number;
  brightness?: number;
  loading?: 'lazy' | 'eager';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  scale = 1,
  brightness = 1,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#132D23] to-[#071C16] text-[#82978B] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="h-8 w-8 stroke-[1.5] text-[#C4F54A]/60" />
        <span className="px-4 text-center text-xs text-[#B7C5BC] line-clamp-2">{alt}</span>
      </div>
    );
  }

  const transformValue = scale !== 1 ? `scale(${scale})` : undefined;
  const filterValue = brightness !== 1 ? `brightness(${brightness})` : undefined;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      style={{
        objectPosition,
        transform: transformValue,
        filter: filterValue,
      }}
    />
  );
}
