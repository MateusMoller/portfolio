const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Mateus Möller',
  email: 'mateushmoller@gmail.com',
  github: 'https://github.com/MateusMoller',
  photo: `${base}avatar.jpg`,
  phone: '(51) 99861-2360',
};

const waLink = (msg: string) => `https://wa.me/5551998612360?text=${encodeURIComponent(msg)}`;

export const tools = [
  'React', 'TypeScript', 'Supabase', 'Python', 'Power BI', 'Excel',
  'ERP SIGER', 'Autodesk Inventor', 'Tailwind', 'PostgreSQL', 'Figma', 'Git',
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

/* Dados que não mudam com o idioma (ordem igual à dos textos abaixo) */
const projectBase: Pick<Project, 'year' | 'url' | 'mock'>[] = [
  { year: '2026', url: 'https://github.com/MateusMoller/grow-finance-hub', mock: 'grow' },
  { year: '2026', mock: 'proc' },
  { year: '2026', url: 'https://github.com/MateusMoller/rua-coberta', mock: 'rua' },
  { year: '2026', url: 'https://github.com/MateusMoller/Controle-de-caixa-simples', mock: 'caixa' },
  { year: '2025', url: 'https://github.com/MateusMoller/Painel-de-Controle-Para-Galvonoplastia-Est-tica', mock: 'galva' },
  { year: '2025', url: 'https://github.com/MateusMoller/Consulta-Imagens-Rech', mock: 'busca' },
];

type ProjectText = Pick<Project, 'title' | 'kind' | 'description' | 'tags'>;
const withBase = (list: ProjectText[]): Project[] => list.map((p, i) => ({ ...projectBase[i], ...p }));

/* ============================== PORTUGUÊS ============================== */
const pt = {
  docTitle: 'Mateus Möller · Processos & Software',
  location: 'Taquara, RS',
  cvFile: `${base}curriculo-mateus-moller.pdf`,
  whatsapp: waLink('Olá, Mateus! Vi seu portfólio e gostaria de conversar.'),

  navLinks: [
    { id: 'sobre', label: 'Sobre' },
    { id: 'servicos', label: 'Competências' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'trajetoria', label: 'Trajetória' },
  ],
  nav: {
    contact: 'Contato',
    home: 'Início',
    main: 'Principal',
    menu: 'Menu',
    theme: 'Alternar tema',
    lang: 'Switch to English',
  },

  preloader: {
    top: 'MÖ — Portfólio',
    steps: ['mapeando processos', 'padronizando fluxos', 'automatizando rotinas', 'medindo resultados'],
  },

  hero: {
    available: 'Disponível para novos desafios',
    meta: 'Processos · Automação · Software',
    tagFrom: 'do processo',
    tagTo: 'ao código',
    ledeBefore: 'Transformo',
    ledeAfter: 'em processos claros, medidos e automatizados, com método de engenharia e software sob medida.',
    cta: 'Ver projetos',
    rotatingWords: ['rotinas', 'planilhas', 'gargalos', 'dados'],
    flowSteps: ['Entrada', 'Mapear', 'Padronizar', 'Automatizar', 'Medir'],
  },

  marqueeLabel: 'Ferramentas que eu uso',

  about: {
    label: 'Sobre',
    manifesto:
      'Ajudo empresas a trabalhar com menos atrito. Entendo como a operação *realmente* funciona, padronizo o que dá certo, defino o que *medir* e, quando a planilha não dá mais conta, construo o *software* que resolve.',
    lead: 'Meu trabalho une duas frentes: engenharia de processos, para enxergar e organizar a operação, e desenvolvimento de software, para automatizar o que é repetitivo e integrar as áreas.',
    sub: 'Atuo do diagnóstico à entrega, na indústria e em escritórios: entendo o problema, desenho a solução e acompanho até ela funcionar no dia a dia de quem usa.',
    facts: [
      { k: 'Processos', v: 'Mapeamento, padronização e indicadores' },
      { k: 'Software', v: 'Sistemas web e ferramentas internas' },
      { k: 'Automação', v: 'Rotinas, integrações e IA aplicada' },
      { k: 'Dados', v: 'Painéis e análises em Power BI e Excel' },
    ],
  },

  services: {
    label: 'Competências',
    title: ['O que eu', 'faço'],
    items: [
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
    ],
  },

  work: {
    label: 'Projetos',
    title: ['Trabalhos', 'selecionados'],
    intro: 'Processos, sistemas e automações construídos para resolver problemas reais de operação, da fábrica ao escritório.',
    hint: 'Role para navegar',
    privateRepo: 'Repositório privado',
    moreOn: 'Mais no',
    projects: withBase([
      {
        title: 'Grow Finance Hub',
        kind: 'Plataforma interna',
        description:
          'Hub da Grow Contabilidade: rotinas financeiras, aba de processos sincronizada com o GitHub e notificações push como PWA.',
        tags: ['React', 'TypeScript', 'Supabase', 'PWA'],
      },
      {
        title: 'Processos Contábeis',
        kind: 'Gestão de processos',
        description:
          'Base de processos da Grow Contabilidade: 30 processos mapeados em 5 áreas (Comercial, Contabilidade, DP, Fiscal e Gerência), com procedimentos, 28 fluxogramas e checklists.',
        tags: ['Mapeamento', 'Fluxogramas', 'Procedimentos', 'draw.io'],
      },
      {
        title: 'Rua Coberta',
        kind: 'Pedidos por IA no WhatsApp',
        description:
          'MVP para uma praça de alimentação com 12 restaurantes: o cliente pede pela IA no WhatsApp, paga uma vez e cada restaurante recebe sua parte no PDV.',
        tags: ['TypeScript', 'IA', 'WhatsApp', 'Postgres'],
      },
      {
        title: 'Controle de Caixa',
        kind: 'Aplicação full-stack',
        description:
          'Registro de entradas e saídas com saldo em tempo real, para trocar a planilha de caixa por um sistema simples.',
        tags: ['TypeScript', 'Vite', 'Drizzle'],
      },
      {
        title: 'Painel de Galvanoplastia',
        kind: 'Monitoramento industrial',
        description:
          'Gestão e monitoramento de galvanoplastia estática, com visão centralizada de cada etapa do tratamento de superfícies metálicas.',
        tags: ['Indústria', 'Monitoramento', 'Gestão'],
      },
      {
        title: 'Buscador de Imagens',
        kind: 'Automação desktop',
        description:
          'Executável em Python feito para a Reginato Metais: selecione um código em qualquer tela, aperte o atalho e a imagem da peça abre na hora.',
        tags: ['Python', 'Automação', 'Windows'],
      },
    ]),
  },

  experience: {
    label: 'Trajetória',
    title: ['Experiência &', 'formação'],
    cv: 'Baixar currículo',
    workTitle: 'Experiência profissional',
    eduTitle: 'Formação',
    skillsTitle: 'Competências',
    jobs: [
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
    ],
    education: [
      { period: '2026 — Cursando', role: 'Engenharia de Produção', org: 'FURG', place: 'Santo Antônio da Patrulha' },
      { period: '2020 — 2023', role: 'Técnico em Mecânica', org: 'ETE Monteiro Lobato (CIMOL)', place: 'Taquara' },
    ],
    skills: [
      'Processos produtivos', 'Processos administrativos', 'Logística', 'Automação de rotinas',
      'Criação de software', 'Pacote Office avançado', 'Manutenção de máquinas',
      'Desenho mecânico', 'Comunicação', 'Trabalho em equipe',
    ],
  },

  contact: {
    label: 'Contato',
    title: ['Vamos construir', 'algo', 'juntos?'],
    send: ['Enviar', 'e-mail'],
    copy: 'Copiar',
    copied: '✓ Copiado',
    whatsapp: 'Mensagem direta no WhatsApp',
    whatsappChat: 'Conversar no WhatsApp',
    cv: 'Currículo',
    top: 'Voltar ao topo',
  },
};

export type Content = typeof pt;

/* ============================== ENGLISH ============================== */
const en: Content = {
  docTitle: 'Mateus Möller · Processes & Software',
  location: 'Taquara, Brazil',
  cvFile: `${base}cv-mateus-moller-en.pdf`,
  whatsapp: waLink('Hi Mateus! I saw your portfolio and would like to talk.'),

  navLinks: [
    { id: 'sobre', label: 'About' },
    { id: 'servicos', label: 'Expertise' },
    { id: 'projetos', label: 'Projects' },
    { id: 'trajetoria', label: 'Experience' },
  ],
  nav: {
    contact: 'Contact',
    home: 'Home',
    main: 'Main',
    menu: 'Menu',
    theme: 'Toggle theme',
    lang: 'Mudar para português',
  },

  preloader: {
    top: 'MÖ — Portfolio',
    steps: ['mapping processes', 'standardizing flows', 'automating routines', 'measuring results'],
  },

  hero: {
    available: 'Open to new opportunities',
    meta: 'Processes · Automation · Software',
    tagFrom: 'from process',
    tagTo: 'to code',
    ledeBefore: 'I turn',
    ledeAfter: 'into clear, measured and automated processes, with engineering method and custom-built software.',
    cta: 'See projects',
    rotatingWords: ['routines', 'spreadsheets', 'bottlenecks', 'data'],
    flowSteps: ['Input', 'Map', 'Standardize', 'Automate', 'Measure'],
  },

  marqueeLabel: 'Tools I use',

  about: {
    label: 'About',
    manifesto:
      'I help companies work with less friction. I learn how the operation *really* works, standardize what works well, define what to *measure* and, when spreadsheets can no longer keep up, build the *software* that solves it.',
    lead: 'My work brings two fronts together: process engineering, to see and organize the operation, and software development, to automate repetitive work and connect teams.',
    sub: 'I work from diagnosis to delivery, in industry and in offices: I understand the problem, design the solution and follow through until it works in the daily routine of the people who use it.',
    facts: [
      { k: 'Processes', v: 'Mapping, standardization and KPIs' },
      { k: 'Software', v: 'Web systems and internal tools' },
      { k: 'Automation', v: 'Routines, integrations and applied AI' },
      { k: 'Data', v: 'Dashboards and analysis in Power BI and Excel' },
    ],
  },

  services: {
    label: 'Expertise',
    title: ['What I', 'do'],
    items: [
      {
        title: 'Process management',
        text: 'I map routines, design flowcharts and procedures and standardize work methods, with clear efficiency, quality and cost indicators.',
        tags: ['Mapping', 'Flowcharts', 'Standardization', 'KPIs'],
      },
      {
        title: 'Custom software',
        text: 'I build web systems and internal tools designed around each operation’s routine: records, controls, dashboards and approval flows.',
        tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
      },
      {
        title: 'Data & KPIs',
        text: 'I turn operational data into dashboards and indicators that show where to act: production, inventory, finance and performance.',
        tags: ['Power BI', 'Excel', 'SQL', 'KPIs'],
      },
      {
        title: 'Automation & integrations',
        text: 'I automate repetitive tasks and connect systems, spreadsheets and channels like WhatsApp, so information flows without rework.',
        tags: ['Python', 'APIs', 'AI', 'WhatsApp'],
      },
    ],
  },

  work: {
    label: 'Projects',
    title: ['Selected', 'work'],
    intro: 'Processes, systems and automations built to solve real operational problems, from the factory floor to the office.',
    hint: 'Scroll to explore',
    privateRepo: 'Private repository',
    moreOn: 'More on',
    projects: withBase([
      {
        title: 'Grow Finance Hub',
        kind: 'Internal platform',
        description:
          'Hub for Grow Contabilidade: financial routines, a processes tab synced with GitHub and push notifications as a PWA.',
        tags: ['React', 'TypeScript', 'Supabase', 'PWA'],
      },
      {
        title: 'Accounting Processes',
        kind: 'Process management',
        description:
          'Process library for Grow Contabilidade: 30 processes mapped across 5 areas (Sales, Accounting, HR, Tax and Management), with procedures, 28 flowcharts and checklists.',
        tags: ['Mapping', 'Flowcharts', 'Procedures', 'draw.io'],
      },
      {
        title: 'Rua Coberta',
        kind: 'AI ordering on WhatsApp',
        description:
          'MVP for a food court with 12 restaurants: customers order through an AI on WhatsApp, pay once, and each restaurant gets its share in its POS.',
        tags: ['TypeScript', 'AI', 'WhatsApp', 'Postgres'],
      },
      {
        title: 'Cash Control',
        kind: 'Full-stack app',
        description:
          'Tracks cash in and out with a real-time balance, replacing the cash spreadsheet with a simple system.',
        tags: ['TypeScript', 'Vite', 'Drizzle'],
      },
      {
        title: 'Electroplating Dashboard',
        kind: 'Industrial monitoring',
        description:
          'Management and monitoring of static electroplating, with a centralized view of every step of metal surface treatment.',
        tags: ['Industry', 'Monitoring', 'Management'],
      },
      {
        title: 'Image Finder',
        kind: 'Desktop automation',
        description:
          'Python executable built for Reginato Metais: select a part code on any screen, press the shortcut and the part’s image opens instantly.',
        tags: ['Python', 'Automation', 'Windows'],
      },
    ]),
  },

  experience: {
    label: 'Experience',
    title: ['Experience &', 'education'],
    cv: 'Download CV',
    workTitle: 'Work experience',
    eduTitle: 'Education',
    skillsTitle: 'Skills',
    jobs: [
      {
        period: 'Feb 2026 — Present',
        role: 'Process Analyst',
        org: 'Grow Contabilidade',
        place: 'Taquara',
        text: 'Creating, organizing and standardizing the firm’s internal processes. Mapping payroll routines and structuring workflows.',
      },
      {
        period: 'Sep 2025 — Feb 2026',
        role: 'Lead / Process Analyst',
        org: 'Reginato Metais',
        place: 'Campo Bom',
        text: 'Analysis, standardization and optimization of production processes: work methods, performance indicators, production support and the link between engineering, quality and operations.',
      },
      {
        period: 'Mar 2025 — Sep 2025',
        role: 'Production Planning & Control Analyst',
        org: 'Reginato Metais',
        place: 'Campo Bom',
        text: 'Production scheduling in the SIGER ERP, inventory control with pivot tables and production data analysis in Power BI and Excel.',
      },
    ],
    education: [
      { period: '2026 — In progress', role: 'Production Engineering', org: 'FURG', place: 'Santo Antônio da Patrulha' },
      { period: '2020 — 2023', role: 'Mechanical Technician', org: 'ETE Monteiro Lobato (CIMOL)', place: 'Taquara' },
    ],
    skills: [
      'Production processes', 'Administrative processes', 'Logistics', 'Routine automation',
      'Software development', 'Advanced Microsoft Office', 'Machine maintenance',
      'Mechanical drawing', 'Communication', 'Teamwork',
    ],
  },

  contact: {
    label: 'Contact',
    title: ['Let’s build', 'something', 'together?'],
    send: ['Send', 'email'],
    copy: 'Copy',
    copied: '✓ Copied',
    whatsapp: 'Message me on WhatsApp',
    whatsappChat: 'Chat on WhatsApp',
    cv: 'CV',
    top: 'Back to top',
  },
};

export type Lang = 'pt' | 'en';
export const content: Record<Lang, Content> = { pt, en };
