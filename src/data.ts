const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Mateus Möller',
  email: 'mateushmoller@gmail.com',
  github: 'https://github.com/MateusMoller',
  cv: `${base}curriculo-mateus-moller.pdf`,
  photo: `${base}avatar.jpg`,
  location: 'Taquara, RS',
  phone: '(51) 99861-2360',
  whatsapp: `https://wa.me/5551998612360?text=${encodeURIComponent('Olá, Mateus! Vi seu portfólio e gostaria de conversar.')}`,
};

export const navLinks = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Competências' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Trajetória' },
];

export const rotatingWords = ['rotinas', 'planilhas', 'gargalos', 'dados'];

export const flowSteps = ['Entrada', 'Mapear', 'Padronizar', 'Automatizar', 'Medir'];

export const tools = [
  'React', 'TypeScript', 'Supabase', 'Python', 'Power BI', 'Excel',
  'ERP SIGER', 'Autodesk Inventor', 'Tailwind', 'PostgreSQL', 'Figma', 'Git',
];

export const manifesto =
  'Ajudo empresas a trabalhar com menos atrito. Entendo como a operação *realmente* funciona, padronizo o que dá certo, defino o que *medir* e, quando a planilha não dá mais conta, construo o *software* que resolve.';

export const facts = [
  { k: 'Processos', v: 'Mapeamento, padronização e indicadores' },
  { k: 'Software', v: 'Sistemas web e ferramentas internas' },
  { k: 'Automação', v: 'Rotinas, integrações e IA aplicada' },
  { k: 'Dados', v: 'Painéis e análises em Power BI e Excel' },
];

export const services = [
  {
    title: 'Gestão de processos',
    text: 'Mapeio rotinas, desenho fluxogramas e procedimentos e padronizo métodos de trabalho, com indicadores claros de eficiência, qualidade e custo.',
    tags: ['Mapeamento', 'Fluxogramas', 'Padronização', 'Indicadores'],
  },
  {
    title: 'Software sob medida',
    text: 'Crio sistemas web e ferramentas internas pensados para a rotina de cada operação: cadastros, controles, painéis e fluxos de aprovação.',
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
  },
  {
    title: 'Dados & indicadores',
    text: 'Transformo os dados da operação em painéis e indicadores que mostram onde agir: produção, estoque, financeiro e desempenho.',
    tags: ['Power BI', 'Excel', 'SQL', 'KPIs'],
  },
  {
    title: 'Automação & integrações',
    text: 'Automatizo tarefas repetitivas e conecto sistemas, planilhas e canais como o WhatsApp, para a informação circular sem retrabalho.',
    tags: ['Python', 'APIs', 'IA', 'WhatsApp'],
  },
];

export type MockKind = 'grow' | 'proc' | 'rua' | 'caixa' | 'galva' | 'busca';

export type Project = {
  title: string;
  kind: string;
  year: string;
  description: string;
  tags: string[];
  /** Sem url = repositório privado: o card não vira link. */
  url?: string;
  mock: MockKind;
};

export const projects: Project[] = [
  {
    title: 'Grow Finance Hub',
    kind: 'Plataforma interna',
    year: '2026',
    description:
      'Hub da Grow Contabilidade: rotinas financeiras, aba de processos sincronizada com o GitHub e notificações push como PWA.',
    tags: ['React', 'TypeScript', 'Supabase', 'PWA'],
    url: 'https://github.com/MateusMoller/grow-finance-hub',
    mock: 'grow',
  },
  {
    title: 'Processos Contábeis',
    kind: 'Gestão de processos',
    year: '2026',
    description:
      'Base de processos da Grow Contabilidade: 30 processos mapeados em 5 áreas (Comercial, Contabilidade, DP, Fiscal e Gerência), com procedimentos, 28 fluxogramas e checklists.',
    tags: ['Mapeamento', 'Fluxogramas', 'Procedimentos', 'draw.io'],
    mock: 'proc',
  },
  {
    title: 'Rua Coberta',
    kind: 'Pedidos por IA no WhatsApp',
    year: '2026',
    description:
      'MVP para uma praça de alimentação com 12 restaurantes: o cliente pede pela IA no WhatsApp, paga uma vez e cada restaurante recebe sua parte no PDV.',
    tags: ['TypeScript', 'IA', 'WhatsApp', 'Postgres'],
    url: 'https://github.com/MateusMoller/rua-coberta',
    mock: 'rua',
  },
  {
    title: 'Controle de Caixa',
    kind: 'Aplicação full-stack',
    year: '2026',
    description:
      'Registro de entradas e saídas com saldo em tempo real, para trocar a planilha de caixa por um sistema simples.',
    tags: ['TypeScript', 'Vite', 'Drizzle'],
    url: 'https://github.com/MateusMoller/Controle-de-caixa-simples',
    mock: 'caixa',
  },
  {
    title: 'Painel de Galvanoplastia',
    kind: 'Monitoramento industrial',
    year: '2025',
    description:
      'Gestão e monitoramento de galvanoplastia estática, com visão centralizada de cada etapa do tratamento de superfícies metálicas.',
    tags: ['Indústria', 'Monitoramento', 'Gestão'],
    url: 'https://github.com/MateusMoller/Painel-de-Controle-Para-Galvonoplastia-Est-tica',
    mock: 'galva',
  },
  {
    title: 'Buscador de Imagens',
    kind: 'Automação desktop',
    year: '2025',
    description:
      'Executável em Python feito para a Reginato Metais: selecione um código em qualquer tela, aperte o atalho e a imagem da peça abre na hora.',
    tags: ['Python', 'Automação', 'Windows'],
    url: 'https://github.com/MateusMoller/Consulta-Imagens-Rech',
    mock: 'busca',
  },
];

export const experience = [
  {
    period: 'Fev 2026 — Atual',
    role: 'Analista de Processos',
    org: 'Grow Contabilidade',
    place: 'Taquara',
    text: 'Criação, organização e padronização dos processos internos do escritório. Mapeamento de rotinas trabalhistas e estruturação de fluxos de trabalho.',
  },
  {
    period: 'Set 2025 — Fev 2026',
    role: 'Líder / Analista de Processos',
    org: 'Reginato Metais',
    place: 'Campo Bom',
    text: 'Análise, padronização e otimização dos processos produtivos: métodos de trabalho, indicadores de desempenho, suporte à produção e interface entre engenharia, qualidade e operações.',
  },
  {
    period: 'Mar 2025 — Set 2025',
    role: 'Analista e Programador de PCP',
    org: 'Reginato Metais',
    place: 'Campo Bom',
    text: 'Programação da produção no ERP SIGER, controle de estoque com tabelas dinâmicas e análise de dados de produção em Power BI e Excel.',
  },
];

export const education = [
  {
    period: '2026 — Cursando',
    role: 'Engenharia de Produção',
    org: 'FURG',
    place: 'Santo Antônio da Patrulha',
  },
  {
    period: '2020 — 2023',
    role: 'Técnico em Mecânica',
    org: 'ETE Monteiro Lobato (CIMOL)',
    place: 'Taquara',
  },
];

export const skills = [
  'Processos produtivos', 'Processos administrativos', 'Logística', 'Automação de rotinas',
  'Criação de software', 'Pacote Office avançado', 'Manutenção de máquinas',
  'Desenho mecânico', 'Comunicação', 'Trabalho em equipe',
];
