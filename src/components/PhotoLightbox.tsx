import { useEffect } from 'react';
import { X } from 'lucide-react';
import { type GalleryPhoto, getWhatsAppUrl } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PhotoLightboxProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-xl bg-slate-900 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3">
          <div className="min-w-0">
            <p className="truncate font-semibold text-white">{photo.title}</p>
            <p className="text-xs text-slate-400">{photo.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar foto"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-hidden bg-black">
          <img
            src={photo.image}
            alt={photo.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[65vh] w-full object-contain"
          />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-800 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-300">{photo.caption}</p>
          <a
            href={getWhatsAppUrl(
              `Olá! Vi a foto "${photo.title}" no site da JG Locação e quero cotar uma caçamba.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-green-700"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Cotar no WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
