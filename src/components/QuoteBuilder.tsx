import { Mail } from 'lucide-react';
import { COMPANY, getWhatsAppUrl } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

const QUICK_OPTIONS = [
  {
    label: 'Pedir caçamba 4 m³',
    sub: 'Reformas e uso residencial',
    message:
      'Olá! Gostaria de solicitar uma caçamba de 4m³ para reforma. Pode me informar valor e disponibilidade?',
  },
  {
    label: 'Pedir caçamba 5 m³',
    sub: 'Obras e maior volume',
    message:
      'Olá! Preciso de orçamento para caçamba de 5m³ para obra. Pode me informar valor e prazo?',
  },
  {
    label: 'Limpeza, madeira ou poda',
    sub: 'Terrenos e quintais',
    message:
      'Olá! Quero alugar uma caçamba para limpeza de terreno, madeira ou poda. Como funciona?',
  },
  {
    label: 'Tirar uma dúvida',
    sub: 'Falar com atendente',
    message:
      'Olá! Tenho uma dúvida sobre locação de caçamba de entulho. Pode me ajudar?',
  },
];

export function QuoteBuilder() {
  return (
    <section
      id="orcamento"
      className="border-y border-slate-200 bg-slate-900 py-14 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-amber-400">
              Sem formulários e sem burocracia
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Solicite sua Caçamba Direto no WhatsApp
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
              Clique no botão abaixo para conversar diretamente com nossa equipe.
              Você recebe o orçamento transparente antes de confirmar o pedido.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppUrl(
                  'Olá! Vi o site da JG Locação de Caçambas e quero solicitar um orçamento.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-green-600 px-7 py-3.5 text-base font-bold text-white shadow-md transition-colors hover:bg-green-700"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Chamar no WhatsApp Agora</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800 pt-5 text-sm text-slate-300">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] items-center gap-2 font-semibold text-green-400 hover:text-green-300"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span className="tabular-nums">{COMPANY.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex min-h-[40px] items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="break-all">{COMPANY.email}</span>
              </a>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {QUICK_OPTIONS.map((item) => (
              <a
                key={item.label}
                href={getWhatsAppUrl(item.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-700 bg-slate-800/80 p-5 transition-colors hover:border-green-500 hover:bg-slate-800"
              >
                <div>
                  <p className="text-base font-bold text-white">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-300">{item.sub}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-green-400 group-hover:text-green-300">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Abrir conversa</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
