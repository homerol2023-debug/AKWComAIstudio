import {useState} from 'react';
import {ServiceIcon} from './ServiceIcon';

interface VisualFrameProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSlug?: string;
  className?: string;
  eager?: boolean;
}

export function VisualFrame({
  src,
  alt,
  fallbackTitle,
  fallbackSlug = 'it-infrastructure-solutions',
  className = '',
  eager = false,
}: VisualFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B162C] via-[#122447] to-[#1A3566] p-6 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-blue-300">
          <ServiceIcon slug={fallbackSlug} className="h-5 w-5" />
        </div>
        <p className="relative font-display text-sm font-semibold tracking-tight text-slate-100">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
