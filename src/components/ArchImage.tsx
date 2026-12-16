import { useState } from 'react';
import { Maximize2 } from 'lucide-react';

interface ArchImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  onExpand?: () => void;
  expandLabel?: string;
  className?: string;
}

export function ArchImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  priority = false,
  onExpand,
  expandLabel,
  className = '',
}: ArchImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`arch-frame ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F1EFEA] p-6 text-center">
          <span className="font-serif-display text-sm tracking-widest text-[#8A6838]">
            STUDIO KREATE
          </span>
          <span className="mt-2 max-w-xs text-xs text-[#4D4942]">{alt}</span>
        </div>
      )}

      {onExpand && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onExpand();
          }}
          aria-label={expandLabel || `Inspect ${alt} fullscreen`}
          className="absolute right-3 bottom-3 flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#151412]/16 bg-[#F8F7F4]/92 text-[#151412] backdrop-blur-sm transition-all duration-200 hover:border-[#8A6838] hover:text-[#8A6838] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 [.arch-frame:hover_&]:sm:opacity-100"
        >
          <Maximize2 className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
