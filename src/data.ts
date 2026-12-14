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

export const rotatingWords = ['processos', 'rotinas', 'planilhas', 'dados'];

export const flowSteps = ['Entrada', 'Mapear', 'Padronizar', 'Automatizar', 'Medir'];

export const tools = [
  'React', 'TypeScript', 'Supabase', 'Python', 'Power BI', 'Excel',
  'ERP SIGER', 'Autodesk Inventor', 'Tailwind', 'PostgreSQL', 'Figma', 'Git',
];

export const manifesto =
  'Sou analista de processos e estudante de Engenharia de Produção. Gosto de entender como o trabalho *realmente* acontece: onde trava, onde se repete, onde dá para *medir*. Depois redesenho com método, indicadores e, quando a planilha não basta, *software*.';

export const facts = [
  { k: 'Atual', v: 'Analista de Processos · Grow Contabilidade' },
  { k: 'Formação', v: 'Engenharia de Produção · FURG' },
  { k: 'Base técnica', v: 'Técnico em Mecânica · CIMOL' },
  { k: 'Idiomas', v: 'Português · Inglês avançado' },
];

export const services = [
  {
    title: 'Processos',
    text: 'Mapeamento de rotinas, padronização de métodos e fluxos de trabalho, com indicadores de eficiência, qualidade, segurança e custo.',
    tags: ['Mapeamento', 'Padronização', 'Indicadores', 'Fluxos'],
  },
  {
    title: 'Automação & Software',
    text: 'Sistemas web e ferramentas internas que tiram o retrabalho da rotina e integram áreas, do chão de fábrica ao escritório.',
    tags: ['React', 'TypeScript', 'Supabase', 'Python'],
  },
  {
    title: 'Dados & PCP',
    text: 'Programação e controle da produção no ERP, controle de estoque e análise de dados de produção para decidir com números.',
    tags: ['ERP SIGER', 'Power BI', 'Excel', 'Estoque'],
  },
  {
    title: 'Engenharia',
    text: 'Base em mecânica industrial: manutenção de máquinas, desenho mecânico e a interface entre engenharia, qualidade e operações.',
    tags: ['Mecânica', 'Manutenção', 'Inventor', 'Qualidade'],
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
