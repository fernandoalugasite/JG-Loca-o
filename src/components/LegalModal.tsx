import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ALLOWED_WASTE, COMPANY, PROHIBITED_WASTE } from '../data/company';

export type LegalTab = 'privacidade' | 'termos' | 'regras' | 'cnpj';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onClose: () => void;
  onSelectTab: (tab: LegalTab) => void;
}

const TABS: { id: LegalTab; label: string }[] = [
  { id: 'privacidade', label: 'Política de Privacidade' },
  { id: 'termos', label: 'Termos de Uso' },
  { id: 'regras', label: 'Regras de Descarte' },
  { id: 'cnpj', label: 'Dados da Empresa' },
];

export function LegalModal({ activeTab, onClose, onSelectTab }: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Informações legais e políticas da empresa"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Transparência e Políticas
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 py-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto px-5 py-5 text-sm leading-relaxed text-slate-700">
          {activeTab === 'privacidade' && (
            <div className="space-y-4">
              <p className="font-semibold text-slate-900">
                Política de Privacidade e Proteção de Dados (LGPD - Lei nº 13.709/2018)
              </p>
              <p>
                A <strong>{COMPANY.razaoSocial}</strong> (nome fantasia{' '}
                <strong>{COMPANY.nomeFantasiaUpper}</strong>), inscrita no CNPJ sob o nº{' '}
                <span className="tabular-nums">{COMPANY.cnpj}</span>, com sede em{' '}
                {COMPANY.enderecoCompleto}, respeita a sua privacidade e atua em
                conformidade com a Lei Geral de Proteção de Dados Pessoais.
              </p>
              <div>
                <h3 className="font-semibold text-slate-900">1. Coleta de dados</h3>
                <p>
                  Este site não possui formulários, não exige cadastro e não coleta
                  dados bancários. Quando você clica em um botão de WhatsApp, o
                  atendimento acontece diretamente no seu aplicativo com o nosso
                  número oficial ({COMPANY.whatsappDisplay}).
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">2. Finalidade de uso</h3>
                <p>
                  Utilizamos os dados fornecidos exclusivamente para elaboração de
                  orçamento, agendamento de entrega e retirada de caçambas, emissão de
                  documentos fiscais e atendimento ao cliente. Não vendemos nem
                  compartilhamos dados pessoais com terceiros para fins de spam.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">3. Cookies e anúncios</h3>
                <p>
                  Podemos utilizar cookies essenciais e recursos de mensuração de
                  campanhas (como Google Ads) para compreender o desempenho do site e
                  melhorar nosso atendimento. Você pode gerenciar ou bloquear cookies
                  diretamente nas configurações do seu navegador.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">4. Seus direitos</h3>
                <p>
                  Você pode solicitar confirmação, correção ou exclusão de seus dados
                  a qualquer momento pelo e-mail{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-semibold text-slate-900 underline"
                  >
                    {COMPANY.email}
                  </a>{' '}
                  ou WhatsApp {COMPANY.whatsappDisplay}.
                </p>
              </div>
              <p className="text-xs text-slate-500">Última atualização: dezembro de 2026.</p>
            </div>
          )}

          {activeTab === 'termos' && (
            <div className="space-y-4">
              <p className="font-semibold text-slate-900">
                Termos e Condições Gerais de Uso e Locação
              </p>
              <div>
                <h3 className="font-semibold text-slate-900">1. Orçamentos e preços</h3>
                <p>
                  Os valores de locação são informados previamente pelo WhatsApp,
                  considerando o tipo de resíduo, tamanho da caçamba, local de entrega
                  e prazo de permanência. A confirmação do pedido ocorre somente após
                  o aceite expresso do cliente.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">2. Responsabilidade de carga</h3>
                <p>
                  O contratante compromete-se a depositar apenas resíduos
                  não-perigosos permitidos pela legislação municipal e respeitar o
                  limite de altura da borda superior da caçamba, garantindo segurança no
                  transporte.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">3. Local de estacionamento</h3>
                <p>
                  O cliente deve indicar local de fácil acesso para manobra do caminhão
                  poliguindaste, observando regras de trânsito, faixas de pedestres,
                  rampas de acessibilidade, pontos de ônibus e entradas de garagem.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">4. Imagens ilustrativas</h3>
                <p>
                  As fotografias apresentadas neste site representam os tipos de
                  caçambas, veículos e operações típicas do serviço de coleta e
                  transporte de resíduos. Detalhes de pintura ou modelo do caminhão
                  podem variar conforme a disponibilidade da frota no momento da
                  entrega.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'regras' && (
            <div className="space-y-4">
              <p className="font-semibold text-slate-900">
                Materiais permitidos e proibidos nas caçambas
              </p>
              <p>
                Nossa empresa atua com coleta de resíduos não-perigosos (CNAE
                38.11-4-00). Para evitar multas ambientais ou recusa na retirada,
                siga as orientações abaixo:
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                  <h3 className="mb-2 font-bold text-green-900">Pode descartar</h3>
                  <ul className="space-y-1.5 text-xs text-green-950">
                    {ALLOWED_WASTE.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                  <h3 className="mb-2 font-bold text-red-900">Proibido descartar</h3>
                  <ul className="space-y-1.5 text-xs text-red-950">
                    {PROHIBITED_WASTE.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cnpj' && (
            <div className="space-y-3">
              <p className="font-semibold text-slate-900">
                Comprovante de Informações Cadastrais da Empresa
              </p>
              <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 px-4">
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">CNPJ</dt>
                  <dd className="tabular-nums font-semibold text-slate-900 sm:col-span-2">
                    {COMPANY.cnpj} ({COMPANY.tipoEstabelecimento})
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Razão Social</dt>
                  <dd className="font-medium text-slate-900 sm:col-span-2">
                    {COMPANY.razaoSocial}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Nome Fantasia</dt>
                  <dd className="font-medium text-slate-900 sm:col-span-2">
                    {COMPANY.nomeFantasiaUpper}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Situação</dt>
                  <dd className="tabular-nums font-semibold text-green-800 sm:col-span-2">
                    {COMPANY.situacaoCadastral} desde {COMPANY.dataSituacao}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Porte / Natureza</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {COMPANY.porte} · {COMPANY.naturezaJuridica}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Endereço</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {COMPANY.enderecoCompleto}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Atividade Principal</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {COMPANY.atividadePrincipal}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">
                    Atividades Secundárias
                  </dt>
                  <dd className="space-y-1 text-slate-900 sm:col-span-2">
                    {COMPANY.atividadesSecundarias.map((act) => (
                      <p key={act}>{act}</p>
                    ))}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
                  <dt className="text-xs font-semibold text-slate-500">Contatos</dt>
                  <dd className="space-y-0.5 tabular-nums text-slate-900 sm:col-span-2">
                    <p>WhatsApp: {COMPANY.whatsappDisplay}</p>
                    <p>E-mail: {COMPANY.email}</p>
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
