import { getWhatsAppUrl } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(
        'Olá! Estou no site da JG Locação de Caçambas e quero fazer um orçamento rápido.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp (31) 97234-0622"
      title="Falar no WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-green-700 sm:right-6 sm:bottom-6 sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden whitespace-nowrap text-sm font-bold sm:inline">
        Chamar no WhatsApp
      </span>
    </a>
  );
}
