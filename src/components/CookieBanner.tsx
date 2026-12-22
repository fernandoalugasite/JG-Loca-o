import { useEffect, useState } from 'react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

const STORAGE_KEY = 'jg_locacao_lgpd_ack';

export function CookieBanner({ onOpenPrivacy }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = window.localStorage.getItem(STORAGE_KEY);
      if (!accepted) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de privacidade e cookies"
      className="fixed bottom-4 left-4 z-30 max-w-sm rounded-lg border border-slate-200 bg-white p-3.5 shadow-lg sm:bottom-6 sm:left-6"
    >
      <p className="text-xs leading-relaxed text-slate-700">
        Utilizamos cookies essenciais para o funcionamento do site e medição de
        anúncios, conforme a LGPD. Consulte nossa{' '}
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="font-semibold text-slate-950 underline underline-offset-2 hover:text-amber-700"
        >
          Política de Privacidade
        </button>
        .
      </p>
      <div className="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAccept}
          className="min-h-[36px] whitespace-nowrap rounded-md bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Entendi e aceito
        </button>
      </div>
    </div>
  );
}
