import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY, getWhatsAppUrl } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Caçambas', href: '#cacambas' },
  { label: 'Fotos', href: '#fotos' },
  { label: 'Orçamento', href: '#orcamento' },
  { label: 'Empresa', href: '#empresa' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
        <a
          href="#topo"
          className="font-display whitespace-nowrap shrink-0 text-2xl font-extrabold tracking-tight text-slate-900"
        >
          {COMPANY.nomeFantasia}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-slate-700 underline-offset-4 transition-colors hover:text-slate-950 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={getWhatsAppUrl(
              'Olá! Gostaria de pedir uma caçamba de entulho.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-green-700 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-green-800 sm:px-4 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Pedir no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2 text-base font-semibold text-slate-800 transition-colors hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
