import { useState } from 'react';
import {
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  FileCheck2,
  Mail,
  Recycle,
  Truck,
  Wrench,
  ZoomIn,
} from 'lucide-react';
import {
  ALLOWED_WASTE,
  CACAMBA_MODELS,
  COMPANY,
  FAQ_ITEMS,
  GALLERY_PHOTOS,
  type GalleryPhoto,
  getWhatsAppUrl,
  PHOTOS,
} from './data/company';
import { Header } from './components/Header';
import { PhotoFrame } from './components/PhotoFrame';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { QuoteBuilder } from './components/QuoteBuilder';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CookieBanner } from './components/CookieBanner';

const HIGHLIGHTS = [
  {
    icon: Truck,
    title: 'Entrega ágil',
    description: 'Caminhões poliguindaste preparados para ruas estreitas e obras.',
  },
  {
    icon: CalendarClock,
    title: 'Atendimento direto',
    description: 'Orçamento e agendamento combinados rapidamente pelo WhatsApp.',
  },
  {
    icon: Recycle,
    title: 'Descarte regularizado',
    description: 'Destinação de resíduos não-perigosos em áreas adequadas.',
  },
  {
    icon: FileCheck2,
    title: 'Empresa desde 2012',
    description: `CNPJ ${COMPANY.cnpj} ativo e regularizado.`,
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Chame no WhatsApp',
    description: 'Informe o tipo de entulho e quando precisa receber a caçamba.',
    image: PHOTOS.residencial,
    imageAlt: 'Caçamba amarela pronta para reforma residencial',
  },
  {
    number: '02',
    title: 'Entregamos no local',
    description: 'Nosso caminhão posiciona a caçamba com cuidado no ponto combinado.',
    image: PHOTOS.heroTruck,
    imageAlt: 'Caminhão poliguindaste posicionando caçamba na rua',
  },
  {
    number: '03',
    title: 'Retiramos e destinamos',
    description: 'Na retirada, cobrimos com lona e levamos para triagem regularizada.',
    image: PHOTOS.reformaAlvenaria,
    imageAlt: 'Caçamba amarela carregada com tijolos e restos de reforma pronta para retirada',
  },
];

export default function App() {
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cnpjCopied, setCnpjCopied] = useState(false);

  const handleCopyCnpj = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.cnpj);
      setCnpjCopied(true);
      window.setTimeout(() => setCnpjCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div id="topo" className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 pt-4 pb-8 sm:px-6 sm:py-12 lg:py-14">
            <div className="grid items-stretch gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
                <p className="text-xs font-semibold text-amber-700 sm:text-sm">
                  Atendimento direto pelo WhatsApp · Ativa desde 2012
                </p>

                <h1 className="font-display mt-3 text-4xl font-extrabold leading-[1.03] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
                  Locação de Caçamba de Entulho Rápida e Segura
                </h1>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                  Entrega para reformas, construções e limpeza de terrenos. Fale
                  direto no WhatsApp e receba seu orçamento sem compromisso.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={getWhatsAppUrl(
                      'Olá! Vim pelo site da JG Locação e quero cotar uma caçamba de entulho.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-green-700 px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-green-800"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>Pedir no WhatsApp</span>
                  </a>
                  <a
                    href="#cacambas"
                    className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100"
                  >
                    Ver fotos e tamanhos
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="tabular-nums">WhatsApp {COMPANY.whatsappDisplay}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">CNPJ {COMPANY.cnpj}</span>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <div className="relative h-full overflow-hidden rounded-xl bg-slate-900 shadow-md">
                  <PhotoFrame
                    src={PHOTOS.heroTruck}
                    alt="Caminhão poliguindaste posicionando caçamba amarela de entulho com operador"
                    loading="eager"
                    className="aspect-square w-full sm:aspect-[5/4] lg:aspect-[6/5] lg:h-full"
                    imgClassName="object-center"
                  />
                </div>
              </div>
            </div>

            {/* 4-column proof strip directly below hero */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">{item.title}</h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Models & Photos Section */}
        <section id="cacambas" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-amber-700">
                  Escolha pelo tipo de obra
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                  Modelos de Caçamba em Fotos Reais
                </h2>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Olá! Não tenho certeza do tamanho ideal de caçamba para minha obra. Pode me ajudar?'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start whitespace-nowrap text-sm font-bold text-green-700 underline underline-offset-4 hover:text-green-800 sm:self-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Tirar dúvida no WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {CACAMBA_MODELS.map((model) => (
                <article
                  key={model.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <PhotoFrame
                    src={model.image}
                    alt={model.imageAlt}
                    className="aspect-square w-full"
                    imgClassName="object-center"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold text-slate-500">
                      <span className="tabular-nums font-bold text-amber-700">
                        {model.size}
                      </span>{' '}
                      · {model.idealFor}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold text-slate-950">
                      {model.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {model.summary}
                    </p>
                    <p className="mt-3 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500 tabular-nums">
                      {model.dimensions}
                    </p>
                    <a
                      href={getWhatsAppUrl(model.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-green-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-800"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Cotar {model.size} no WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Secondary CNAE strip */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-slate-950">
                  <Wrench className="h-5 w-5" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    Também alugamos equipamentos para construção
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-700">
                    Locação de máquinas e equipamentos sem operador (exceto andaimes),
                    conforme nossa atividade cadastrada. Consulte disponibilidade.
                  </p>
                </div>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Olá! Vi no site que vocês também alugam máquinas e equipamentos para construção. Quais estão disponíveis?'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Consultar no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Visual Bento Photo Gallery */}
        <section id="fotos" className="border-t border-slate-200 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-amber-700">
                Veja nossa operação em imagens
              </p>
              <h2 className="font-display mt-1 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Da Entrega à Destinação Correta do Entulho
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Toque em qualquer foto para ampliar e conferir como funciona a entrega,
                o transporte lonado e a separação dos materiais.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className={`group relative overflow-hidden rounded-xl bg-slate-900 text-left ${
                    index === 0
                      ? 'sm:col-span-2 lg:col-span-3'
                      : index === 1
                        ? 'lg:col-span-3'
                        : 'lg:col-span-2'
                  }`}
                >
                  <PhotoFrame
                    src={photo.image}
                    alt={photo.imageAlt}
                    className="aspect-square w-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03] object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-amber-300">
                          {photo.category}
                        </p>
                        <p className="mt-0.5 text-base font-bold text-white">
                          {photo.title}
                        </p>
                        <p className="mt-0.5 hidden text-xs text-slate-200 sm:block">
                          {photo.caption}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-amber-400 group-hover:text-slate-950">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl bg-slate-900 px-6 py-7 text-center text-white sm:flex-row sm:text-left">
              <div>
                <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                  Precisa de caçamba para hoje ou amanhã?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Mande uma mensagem no WhatsApp e respondemos rapidinho.
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Olá! Preciso verificar disponibilidade de caçamba para hoje ou amanhã.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-green-600 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-green-700"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* How It Works - 3 Visual Steps */}
        <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-amber-700">Simples e direto</p>
              <h2 className="font-display mt-1 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Como Funciona em 3 Passos
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <PhotoFrame
                    src={step.image}
                    alt={step.imageAlt}
                    className="aspect-square w-full sm:aspect-[5/4]"
                    imgClassName="object-center"
                  />
                  <div className="p-5">
                    <p className="font-display text-3xl font-extrabold text-amber-600 tabular-nums">
                      {step.number}.
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Quote Builder */}
        <QuoteBuilder />

        {/* Allowed vs Prohibited Waste */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-amber-700">
                  Descarte consciente e legalizado
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                  O Que Pode Jogar na Caçamba
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Trabalhamos exclusivamente com resíduos não-perigosos. Respeitar essa
                  separação evita multas e garante o descarte correto do seu entulho.
                </p>
                <PhotoFrame
                  src={PHOTOS.obraGrande}
                  alt="Caçamba amarela carregada com concreto, telhas e entulho de construção"
                  className="mt-6 aspect-square w-full rounded-xl border border-slate-200"
                  imgClassName="object-center"
                />
              </div>

              <div className="grid gap-5 lg:col-span-7">
                <div className="rounded-xl border border-green-200 bg-green-50 p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700" />
                    <h3 className="text-lg font-bold text-green-950">Pode descartar</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-green-950">
                    {ALLOWED_WASTE.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setLegalTab('regras')}
                    className="text-sm font-bold text-slate-900 underline underline-offset-4 hover:text-amber-700"
                  >
                    Ver regras completas de descarte e altura máxima
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold text-amber-700">
                Tire suas dúvidas antes de pedir
              </p>
              <h2 className="font-display mt-1 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50 sm:text-base"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Company Transparency / Google Ads Compliance */}
        <section
          id="empresa"
          className="border-t border-slate-200 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-amber-700">
                  Transparência total para nossos clientes
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                  Empresa Regularizada e Ativa Desde 2012
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  A {COMPANY.razaoSocial} está regularmente inscrita na Receita Federal
                  e atua com coleta de resíduos não-perigosos e locação de equipamentos
                  para construção.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppUrl(
                      'Olá! Gostaria de falar com a equipe da JG Locação de Caçambas.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-green-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-green-800"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Falar no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyCnpj}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    {cnpjCopied ? (
                      <>
                        <Check className="h-4 w-4 text-green-700" />
                        <span>CNPJ copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copiar CNPJ</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                  <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
                    <Building2 className="h-5 w-5 text-amber-700" />
                    <h3 className="text-base font-bold text-slate-950">
                      Dados Cadastrais Oficiais
                    </h3>
                  </div>

                  <dl className="mt-4 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        Razão Social
                      </dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        {COMPANY.razaoSocial}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        Nome Fantasia
                      </dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        {COMPANY.nomeFantasiaUpper} ({COMPANY.porte})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">CNPJ</dt>
                      <dd className="mt-0.5 font-semibold tabular-nums text-slate-900">
                        {COMPANY.cnpj} · {COMPANY.tipoEstabelecimento}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        Situação Cadastral
                      </dt>
                      <dd className="mt-0.5 font-semibold tabular-nums text-green-800">
                        {COMPANY.situacaoCadastral} desde {COMPANY.dataAbertura}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold text-slate-500">
                        Atividade Principal
                      </dt>
                      <dd className="mt-0.5 text-slate-800">
                        {COMPANY.atividadePrincipal}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        WhatsApp para Pedidos
                      </dt>
                      <dd className="mt-0.5 tabular-nums font-bold text-green-800">
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {COMPANY.whatsappDisplay}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        E-mail
                      </dt>
                      <dd className="mt-0.5 text-slate-800">
                        <p className="flex items-center gap-1.5 break-all">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                          <a
                            href={`mailto:${COMPANY.email}`}
                            className="hover:underline"
                          >
                            {COMPANY.email}
                          </a>
                        </p>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => setLegalTab('cnpj')}
                      className="text-xs font-bold text-slate-800 underline underline-offset-4 hover:text-amber-700"
                    >
                      Ver ficha cadastral completa e CNAEs secundários
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-extrabold text-white">
                {COMPANY.nomeFantasia}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                {COMPANY.razaoSocial} · CNPJ{' '}
                <span className="tabular-nums">{COMPANY.cnpj}</span>
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-sm font-bold text-white">Navegação</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#cacambas" className="hover:text-amber-400">
                    Caçambas e tamanhos
                  </a>
                </li>
                <li>
                  <a href="#fotos" className="hover:text-amber-400">
                    Fotos da operação
                  </a>
                </li>
                <li>
                  <a href="#orcamento" className="hover:text-amber-400">
                    Pedir orçamento
                  </a>
                </li>
                <li>
                  <a href="#empresa" className="hover:text-amber-400">
                    Dados da empresa
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-sm font-bold text-white">Políticas e Legal</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('privacidade')}
                    className="hover:text-amber-400"
                  >
                    Política de Privacidade (LGPD)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('termos')}
                    className="hover:text-amber-400"
                  >
                    Termos de Uso e Locação
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('regras')}
                    className="hover:text-amber-400"
                  >
                    Regras de Descarte
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTab('cnpj')}
                    className="hover:text-amber-400"
                  >
                    Comprovante Cadastral (CNPJ)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 {COMPANY.razaoSocial}. Todos os direitos reservados.</p>
            <p>
              Atendimento: WhatsApp{' '}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums font-semibold text-green-400 hover:underline"
              >
                {COMPANY.whatsappDisplay}
              </a>
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
      <CookieBanner onOpenPrivacy={() => setLegalTab('privacidade')} />
      <LegalModal
        activeTab={legalTab}
        onClose={() => setLegalTab(null)}
        onSelectTab={setLegalTab}
      />
      <PhotoLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
