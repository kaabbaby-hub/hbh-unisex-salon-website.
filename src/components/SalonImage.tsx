import { useState } from 'react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SalonImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel = 'HBH Unisex Salon',
}: SalonImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#5C554C] border border-[#D9D0C1] p-6 text-center ${containerClassName}`}
      >
        <span className="font-serif text-xl text-[#1C1815] tracking-wide">
          {fallbackLabel}
        </span>
        <span className="mt-1 text-xs text-[#5C554C]">Photograph unavailable</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
