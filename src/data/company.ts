export const COMPANY = {
  nomeFantasia: 'JG Locação',
  nomeFantasiaUpper: 'JG LOCACAO',
  razaoSocial: 'JG LOCACAO DE CACAMBAS LTDA',
  cnpj: '17.424.234/0001-69',
  tipoEstabelecimento: 'MATRIZ',
  dataAbertura: '29/11/2012',
  situacaoCadastral: 'ATIVA',
  dataSituacao: '29/11/2012',
  porte: 'ME',
  naturezaJuridica: '206-2 - Sociedade Empresária Limitada',
  atividadePrincipal: '38.11-4-00 - Coleta de resíduos não-perigosos',
  atividadesSecundarias: [
    '77.32-2-01 - Aluguel de máquinas e equipamentos para construção sem operador, exceto andaimes',
    '82.11-3-00 - Serviços combinados de escritório e apoio administrativo',
  ],
  logradouro: 'Rua Ernani Pinto',
  numero: '577',
  complemento: 'Fundos',
  bairro: 'Vila Maria Alta',
  municipio: 'São Paulo',
  uf: 'SP',
  cep: '02128-020',
  cepFormatado: '02.128-020',
  enderecoCompleto: 'Rua Ernani Pinto, 577 - Fundos, Vila Maria Alta, São Paulo - SP, CEP 02128-020',
  email: 'jgcacambas@outlook.com',
  emailUpper: 'JGCACAMBAS@OUTLOOK.COM',
  whatsappDisplay: '(31) 97234-0622',
  whatsappDigits: '5531972340622',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Vi o site da JG Locação de Caçambas e gostaria de solicitar um orçamento de caçamba de entulho.';
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${text}`;
}

export const PHOTOS = {
  heroTruck: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_34-4_138d8e56.png',
  residencial: '/assets/aistudio/Ca_amba_Amarela_em_Frente___Casa-1_ff2ab966.png',
  obraGrande: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_de_Constru__o-2_3a1a586b.png',
  reformaAlvenaria: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_32-1_bb996e2b.png',
  cacambaAzul: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_34-5_b490f389.png',
} as const;

export interface CacambaModel {
  id: string;
  size: string;
  title: string;
  idealFor: string;
  dimensions: string;
  summary: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const CACAMBA_MODELS: CacambaModel[] = [
  {
    id: '4m3-residencial',
    size: '4 m³',
    title: 'Caçamba Residencial e Reforma',
    idealFor: 'Casas, apartamentos e comércios',
    dimensions: 'Aprox. 2,60m × 1,60m × 1,20m',
    summary:
      'O modelo mais pedido para obras residenciais. Cabe na vaga de um carro e comporta entulho de reforma de banheiros, cozinhas, pisos e pequenas demolições.',
    image: PHOTOS.residencial,
    imageAlt: 'Caçamba de entulho amarela de 4 metros cúbicos estacionada em frente a uma casa em reforma',
    whatsappMessage:
      'Olá! Gostaria de cotar uma caçamba de 4m³ para reforma residencial. Pode me informar valor e disponibilidade?',
  },
  {
    id: '5m3-obra',
    size: '5 m³',
    title: 'Caçamba para Obras e Construção',
    idealFor: 'Construtoras, galpões e reformas maiores',
    dimensions: 'Aprox. 2,90m × 1,65m × 1,30m',
    summary:
      'Estrutura reforçada para maior volume de alvenaria, concreto, blocos e sobras de obra. Agendamento de troca programada para manter o canteiro limpo.',
    image: PHOTOS.obraGrande,
    imageAlt: 'Caçamba estacionária amarela de 5 metros cúbicos com blocos e concreto em obra comercial',
    whatsappMessage:
      'Olá! Preciso de orçamento para caçamba de 5m³ para obra/construção. Qual o prazo de entrega?',
  },
  {
    id: 'limpeza-terreno',
    size: '4 m³ / 5 m³',
    title: 'Limpeza de Quintal, Terreno e Poda',
    idealFor: 'Remoção de madeira, gesso e entulho leve',
    dimensions: 'Consulte o tamanho ideal no WhatsApp',
    summary:
      'Prática para limpeza pós-obra, retirada de madeiras secas, gesso ensacado, galhos e podas de jardim sem sujeira na calçada.',
    image: PHOTOS.cacambaAzul,
    imageAlt: 'Caçamba estacionária azul vazia estacionada na rua pronta para recebimento de resíduos',
    whatsappMessage:
      'Olá! Quero alugar uma caçamba para limpeza de terreno/madeira/poda. Como funciona o orçamento?',
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'standard';
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'entrega-caminhao',
    title: 'Entrega com caminhão poliguindaste',
    caption: 'Posicionamento preciso com correntes e equipe preparada.',
    category: 'Entrega',
    image: PHOTOS.heroTruck,
    imageAlt: 'Caminhão poliguindaste branco posicionando caçamba amarela com auxílio de operador usando capacete e colete',
    aspect: 'standard',
  },
  {
    id: 'cacamba-amarela-vazia',
    title: 'Caçamba pronta para uso',
    caption: 'Entregue vazia e posicionada junto ao meio-fio sem atrapalhar a rua.',
    category: 'Residencial',
    image: PHOTOS.residencial,
    imageAlt: 'Caçamba amarela vazia estacionada em frente a residência',
    aspect: 'standard',
  },
  {
    id: 'reforma-alvenaria',
    title: 'Remoção de tijolos e pisos',
    caption: 'Ideal para entulho de reformas de banheiros, cozinhas e demolições.',
    category: 'Reforma',
    image: PHOTOS.reformaAlvenaria,
    imageAlt: 'Caçamba amarela cheia de tijolos, pisos e entulho de reforma em frente a casa',
    aspect: 'standard',
  },
  {
    id: 'obra-entulho',
    title: 'Obras e construções',
    caption: 'Suporta concreto, blocos, argamassa e restos pesados de alvenaria.',
    category: 'Obras',
    image: PHOTOS.obraGrande,
    imageAlt: 'Caçamba amarela carregada com concreto, telhas e entulho de construção',
    aspect: 'standard',
  },
  {
    id: 'cacamba-azul',
    title: 'Caçamba reforçada para limpeza',
    caption: 'Estrutura robusta para reformas, garagens, quintais e terrenos.',
    category: 'Limpeza',
    image: PHOTOS.cacambaAzul,
    imageAlt: 'Caçamba estacionária azul vazia estacionada na guia de rua residencial',
    aspect: 'standard',
  },
];

export const ALLOWED_WASTE = [
  'Tijolos, blocos e restos de alvenaria',
  'Concreto, argamassa e cimento endurecido',
  'Pisos, azulejos, cerâmicas e telhas',
  'Terra, areia e pedra de escavação (sem contaminação)',
  'Madeira de obra, ripas, portas e batentes',
  'Gesso e drywall (separado ou ensacado, sob consulta)',
  'Galhos secos e podas de jardim',
];

export const PROHIBITED_WASTE = [
  'Lixo orgânico, doméstico ou restos de comida',
  'Resíduos perigosos, químicos, tintas e solventes',
  'Óleos, graxas, combustíveis e embalagens contaminadas',
  'Lixo hospitalar, medicamentos e perfurocortantes',
  'Eletrônicos, pilhas, baterias e lâmpadas fluorescentes',
  'Pneus, amianto e materiais radioativos ou tóxicos',
  'Carga acima da borda superior da caçamba',
];

export const FAQ_ITEMS = [
  {
    question: 'Como faço para alugar uma caçamba?',
    answer:
      'Basta clicar em qualquer botão de WhatsApp do site e informar o tipo de entulho e a data desejada. Respondemos com o valor exato e combinamos o horário de entrega.',
  },
  {
    question: 'Qual o valor da locação?',
    answer:
      'O valor varia conforme o tipo de resíduo (entulho limpo, terra, gesso ou madeira), o tamanho da caçamba e o tempo de permanência. Enviamos o orçamento transparente pelo WhatsApp antes de confirmar o pedido, sem taxas escondidas.',
  },
  {
    question: 'Por quantos dias posso ficar com a caçamba?',
    answer:
      'O período padrão de locação é combinado no momento do pedido conforme a necessidade da obra. Caso precise de mais dias ou de troca rápida, basta chamar no WhatsApp.',
  },
  {
    question: 'Até que altura posso encher a caçamba?',
    answer:
      'Por norma de trânsito e segurança no transporte, o entulho não pode ultrapassar o limite da borda superior da caçamba (nível da chapa). Isso evita queda de material durante o trajeto.',
  },
  {
    question: 'A empresa emite nota fiscal e descarta corretamente?',
    answer:
      'Sim. A JG Locação de Caçambas Ltda está ativa desde 29/11/2012 (CNPJ 17.424.234/0001-69), atua na coleta de resíduos não-perigosos e realiza a destinação em áreas adequadas.',
  },
  {
    question: 'Vocês também alugam equipamentos para obra?',
    answer:
      'Sim, conforme nossa atividade econômica registrada, também trabalhamos com locação de máquinas e equipamentos para construção sem operador (exceto andaimes). Consulte disponibilidade pelo WhatsApp.',
  },
];
