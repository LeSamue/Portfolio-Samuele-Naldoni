import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ArtworkImageProps {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export const ArtworkImage: React.FC<ArtworkImageProps> = ({
  src,
  alt,
  title,
  subtitle,
  className = 'w-full h-full object-contain',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center bg-[#F2F0EB] border border-[#E4E4E4] px-6 py-8 text-center"
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-6 h-6 text-[#6B6B6B] mb-3 stroke-[1.25]" aria-hidden="true" />
        <p className="font-serif italic text-lg text-[#161616]">{title}</p>
        {subtitle && (
          <p className="text-xs text-[#6B6B6B] mt-1 max-w-[24ch]">{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
