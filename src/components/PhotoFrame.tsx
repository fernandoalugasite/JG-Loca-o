import { useState } from 'react';
import { Truck } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function PhotoFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-amber-950 p-6 text-center text-slate-200 ${className}`}
      >
        <Truck className="mb-3 h-10 w-10 text-amber-400" strokeWidth={1.6} />
        <p className="max-w-xs text-sm font-medium text-slate-100">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
