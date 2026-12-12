import {
  ContractableSolution,
  TargetAudienceCard,
  CredentialMetric,
  CaseStudy,
  AuthorizedTestimonial,
  ValorMarcaCicla,
} from '../types/cicla';

export const contactData = {
  name: 'Daniel Carvalho',
  brand: 'Cicla',
  role: 'Fundador e Consultor Especialista em Economia Circular',
  email: 'daniel@ciclabrasil.com.br',
  phone: '+55 (11) 97034-0808',
  phoneDisplay: '(11) 97034-0808',
  address: 'São Paulo, SP · Atuação em todo o Brasil',
  defaultWhatsappMessage:
    'Olá, Daniel. Conheci a Cicla pelo site e gostaria de solicitar uma conversa inicial.',
  whatsappUrl:
    'https://wa.me/5511970340808?text=Ol%C3%A1%2C%20Daniel.%20Conheci%20a%20Cicla%20pelo%20site%20e%20gostaria%20de%20solicitar%20uma%20conversa%20inicial.',
  emailUrl:
    'mailto:daniel@ciclabrasil.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20Conversa%20Inicial%20-%20Cicla',
  phoneUrl: 'tel:+5511970340808',
  linkedinDanielUrl: 'https://www.linkedin.com/in/daniel-cicla',
  linkedinCompanyUrl: 'https://www.linkedin.com/company/cicla-brasil/',
  photoUrl: './daniel-carvalho.jpg?v=2',
};

export const brandPalette = {
  green: '#9AC31C',
  yellow: '#FFE000',
  orange: '#F39200',
  pink: '#E5006B',
  gray: '#575756',
  white: '#FFFFFF',
  purple: '#311853',
  purpleDark: '#220F3B',
  cyan: '#41B6C0',
  mint: '#14BE70',
  navy: '#0B2E4D',
};

export const heroCredentials: string[] = [
  'Daniel Carvalho atua com catadores e organizações de materiais recicláveis desde 2003',
  'Cicla, fundada em janeiro de 2011',
  'Mais de 300 organizações acompanhadas',
  'Experiência com prefeituras e programas empresariais nacionais',
  'Atuação em todo o Brasil',
];

export const credentialMetrics: CredentialMetric[] = [
  {
    id: 'experiencia-daniel',
    value: 'Desde 2003',
    label: 'Trajetória de Daniel Carvalho',
    sublabel: 'Mais de duas décadas de experiência com catadores e organizações de materiais recicláveis',
    iconName: 'Award',
  },
  {
    id: 'fundacao-cicla',
    value: 'Jan. 2011',
    label: 'Cicla Fundada',
    sublabel: 'Consultoria especializada em coleta seletiva municipal, organizações de catadores e investimento social',
    iconName: 'Calendar',
  },
  {
    id: 'organizacoes',
    value: '+300',
    label: 'Organizações Acompanhadas',
    sublabel: 'Desenvolvimento institucional e gestão de informações em programas de alcance nacional',
    iconName: 'Users',
  },
  {
    id: 'abrangencia',
    value: 'Todo o Brasil',
    label: 'Atuação Nacional',
    sublabel: 'Experiência comprovada com prefeituras e programas empresariais estruturantes',
    iconName: 'MapPin',
  },
];

export const contractableSolutions: ContractableSolution[] = [
  {
    id: 'coleta-seletiva',
    number: 'Solução 1',
    title: 'Diagnóstico e Estruturação da Coleta Seletiva Municipal',
    targetAudience: 'Prefeituras e consórcios públicos',
    accentColor: brandPalette.cyan,
    bgTint: '#F4FAFB',
    problemsSolved: [
      'Baixa cobertura da coleta seletiva',
      'Custos elevados na gestão de resíduos sólidos',
      'Rotas ineficientes e sem planejamento',
      'Destinação inadequada dos resíduos recicláveis',
      'Dificuldades de integração das organizações de catadores ao sistema municipal',
    ],
    deliverables: [
      'Diagnóstico territorial e operacional',
      'Análise da estrutura existente',
      'Dimensionamento de rotas, veículos, equipes e galpões',
      'Plano de expansão do programa municipal de coleta seletiva',
      'Indicadores e plano de implementação',
      'Apoio à integração das organizações de catadores',
      'Definição de responsabilidades e fluxos operacionais',
    ],
    ctaText: 'Quero estruturar a coleta seletiva',
    whatsappMessage:
      'Olá, Daniel. Conheci a Cicla pelo site e gostaria de conversar sobre a estruturação da coleta seletiva do nosso município.',
    preselectedProfile: 'prefeitura',
  },
  {
    id: 'contratacao-municipal',
    number: 'Solução 2',
    title: 'Plano para Contratação Municipal de Cooperativas de Catadores',
    targetAudience: 'Prefeituras, consórcios públicos e organizações de catadores',
    accentColor: brandPalette.purple,
    bgTint: '#F6F4FA',
    problemsSolved: [
      'Organizações de catadores prestando serviços sem remuneração adequada',
      'Ausência de precificação dos serviços ambientais',
      'Planos de trabalho incompletos e contratações frágeis',
      'Dependência exclusiva da venda dos materiais recicláveis',
      'Falta de dimensionamento dos custos reais da operação',
    ],
    deliverables: [
      'Dimensionamento técnico dos serviços de coleta e triagem',
      'Levantamento dos custos reais da operação',
      'Precificação de coleta, triagem, prensagem, destinação e gestão',
      'Dimensionamento de equipes, veículos e equipamentos',
      'Definição de metas e indicadores de desempenho',
      'Elaboração de plano de trabalho completo',
      'Apoio técnico à estruturação da contratação e remuneração de cooperativas de catadores',
    ],
    ctaText: 'Quero estruturar a contratação de cooperativas de catadores',
    whatsappMessage:
      'Olá, Daniel. Conheci a Cicla pelo site e gostaria de conversar sobre a elaboração de um plano para contratação e remuneração de cooperativas de catadores.',
    preselectedProfile: 'prefeitura',
  },
  {
    id: 'desenvolvimento-cooperativas',
    number: 'Solução 3',
    title: 'Programa de Desenvolvimento de Organizações de Catadores',
    targetAudience: 'Empresas, institutos, fundações e organizações financiadoras',
    accentColor: brandPalette.pink,
    bgTint: '#FFF6FA',
    problemsSolved: [
      'Investimentos isolados sem continuidade',
      'Doações de equipamentos sem acompanhamento técnico',
      'Baixa capacidade de gestão administrativa e financeira',
      'Problemas de governança interna nas organizações de catadores',
      'Baixa produtividade nos galpões de triagem',
      'Dificuldade para demonstrar resultados sociais e produtivos',
    ],
    deliverables: [
      'Diagnóstico institucional e operacional de organizações de catadores',
      'Plano estruturado de desenvolvimento organizacional',
      'Consultorias técnicas especializadas em campo',
      'Formação e capacitação de lideranças e catadores',
      'Melhoria da produção, gestão, governança e segurança do trabalho',
      'Acompanhamento periódico de indicadores',
      'Relatórios consolidados sobre resultados e evolução',
    ],
    ctaText: 'Quero desenvolver organizações de catadores',
    whatsappMessage:
      'Olá, Daniel. Conheci a Cicla pelo site e gostaria de conversar sobre um programa de desenvolvimento de organizações de catadores.',
    preselectedProfile: 'empresa',
  },
  {
    id: 'monitoramento-investimentos',
    number: 'Solução 4',
    title: 'Monitoramento de Investimentos Sociais em Organizações de Catadores',
    targetAudience:
      'Empresas, institutos empresariais, fundações e organizações financiadoras',
    accentColor: brandPalette.green,
    bgTint: '#F8FBEF',
    problemsSolved: [
      'Dificuldade para acompanhar projetos desenvolvidos em várias organizações de catadores',
      'Ausência de informações padronizadas entre organizações apoiadas',
      'Falta de indicadores sociais, institucionais e produtivos',
      'Pouca clareza sobre os resultados dos investimentos sociais realizados',
      'Dificuldade de consolidar aprendizados e evidências de impacto',
    ],
    deliverables: [
      'Definição de indicadores sociais, produtivos e institucionais',
      'Padronização da coleta de informações em campo',
      'Monitoramento periódico de projetos sociais',
      'Acompanhamento da evolução das organizações apoiadas',
      'Consolidação de evidências e aprendizados',
      'Relatórios técnicos e executivos para prestação de contas',
      'Mensuração de resultados sociais, produtivos, institucionais e econômicos',
    ],
    ctaText: 'Quero acompanhar os resultados do investimento',
    whatsappMessage:
      'Olá, Daniel. Conheci a Cicla pelo site e gostaria de conversar sobre o monitoramento de resultados de investimentos sociais em organizações de catadores.',
    preselectedProfile: 'instituto',
  },
];

export const targetAudiences: TargetAudienceCard[] = [
  {
    id: 'prefeituras-consorcios',
    title: 'Prefeituras e Consórcios Públicos',
    subtitle: 'Secretarias de Meio Ambiente, Limpeza Urbana e Planejamento',
    description:
      'Estruturamos programas municipais de coleta seletiva, diagnósticos territoriais e planos de contratação e remuneração de cooperativas de catadores alinhados à gestão de resíduos sólidos.',
    accentColor: brandPalette.cyan,
    iconName: 'Building2',
    relatedSolutions: 'Soluções 1 e 2',
  },
  {
    id: 'empresas-institutos',
    title: 'Empresas, Institutos e Fundações Empresariais',
    subtitle: 'Investimento Social Privado & Programas Socioambientais',
    description:
      'Transformamos investimentos socioambientais em programas estruturantes de desenvolvimento de organizações de catadores, com acompanhamento técnico, indicadores padronizados e resultados mensuráveis.',
    accentColor: brandPalette.pink,
    iconName: 'Factory',
    relatedSolutions: 'Soluções 3 e 4',
  },
  {
    id: 'cooperativas-associacoes',
    title: 'Cooperativas e Associações de Catadores',
    subtitle: 'Protagonistas da Metodologia Cicla',
    description:
      'Atuamos diretamente no fortalecimento institucional, gestão administrativa, produtividade, segurança laboral, governança e preparo para contratos municipais.',
    accentColor: brandPalette.green,
    iconName: 'Users',
    relatedSolutions: 'Soluções 2, 3 e 4',
  },
  {
    id: 'financiadores-cooperacao',
    title: 'Organizações Sociais e Instituições Financiadoras',
    subtitle: 'Organismos de Cooperação & Fundações',
    description:
      'Apoiamos o desenho, a articulação interinstitucional e o monitoramento de projetos de inclusão socioprodutiva de catadores em escala local, regional ou nacional.',
    accentColor: brandPalette.purple,
    iconName: 'HeartHandshake',
    relatedSolutions: 'Soluções 3 e 4',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-cocacola-reciclagem',
    category: 'Empresas',
    title: 'Coca-Cola Brasil — Programa Coletivo Reciclagem',
    clientOrProgram: 'Coca-Cola Brasil · Abrangência Nacional',
    period: '2013–2019',
    contextAndProblem:
      'Necessidade de acompanhar de forma sistemática a evolução produtiva e institucional de dezenas de organizações de catadores apoiadas em diferentes regiões do país, superando a falta de dados padronizados sobre o impacto do investimento social privado.',
    actionPerformed:
      'A Cicla estruturou a gestão de informações, definiu indicadores sociais e produtivos e realizou o monitoramento contínuo do desenvolvimento das organizações participantes do programa.',
    projectScale: 'Mais de 300 organizações de catadores acompanhadas em todo o Brasil.',
    achievedResults:
      'Consolidação de base histórica e relatórios técnicos consistentes que evidenciaram a evolução institucional, produtiva e de renda das organizações apoiadas ao longo do programa.',
    relatedSolutions: ['Solução 3 — Desenvolvimento de Organizações de Catadores', 'Solução 4 — Monitoramento de Investimentos'],
  },
  {
    id: 'case-sp-coopera',
    category: 'Prefeituras',
    title: 'Prefeitura de São Paulo — Programa SP Coopera',
    clientOrProgram: 'Prefeitura Municipal de São Paulo',
    period: 'Gestão Pública Municipal',
    contextAndProblem:
      'Desafio de ampliar a participação formal de cooperativas de catadores no programa municipal de coleta seletiva e fortalecer a estrutura administrativa e operacional das organizações para atender às exigências públicas.',
    actionPerformed:
      'Atuação técnica da Cicla no desenvolvimento institucional das cooperativas de catadores participantes e no suporte à organização das condições necessárias para a ampliação de parcerias com o município.',
    projectScale: 'Ampliação da rede de organizações de catadores participantes na maior metrópole do país.',
    achievedResults:
      'Contribuição direta para o desenvolvimento organizacional das cooperativas de catadores e para o aumento do número de organizações integradas e conveniadas ao programa municipal.',
    relatedSolutions: ['Solução 1 — Coleta Seletiva Municipal', 'Solução 2 — Contratação de Cooperativas de Catadores'],
  },
  {
    id: 'case-curitiba-ecocidadao',
    category: 'Prefeituras',
    title: 'Prefeitura de Curitiba — Projeto EcoCidadão',
    clientOrProgram: 'Prefeitura Municipal de Curitiba',
    period: '2007–2009',
    contextAndProblem:
      'Necessidade de integrar catadores de materiais recicláveis ao sistema oficial de gestão de resíduos sólidos urbanos da cidade, garantindo infraestrutura de triagem, organização coletiva e melhores condições de trabalho.',
    actionPerformed:
      'Dentro de sua trajetória iniciada em 2003, Daniel Carvalho coordenou a implantação do Projeto EcoCidadão em Curitiba entre 2007 e 2009, estruturando parques de recepção, fluxos operacionais e inclusão socioprodutiva.',
    projectScale: 'Programa municipal estruturante na capital paranaense, reconhecido nacionalmente.',
    achievedResults:
      'Estruturação de um modelo pioneiro no Brasil de inclusão de organizações de catadores na coleta seletiva municipal, consolidando referências metodológicas aplicadas posteriormente pela Cicla.',
    relatedSolutions: ['Solução 1 — Coleta Seletiva Municipal', 'Solução 2 — Contratação de Cooperativas de Catadores'],
  },
];

/**
 * Estrutura preparada para receber futuros depoimentos autorizados de clientes.
 * Nenhum depoimento é exibido até possuir autorização formal, nome, cargo e organização identificados.
 */
export const authorizedTestimonials: AuthorizedTestimonial[] = [];

export const valoresMarcaCicla: ValorMarcaCicla[] = [
  {
    id: 'dignidade-laboral',
    number: '01',
    title: 'Dignidade Laboral',
    description:
      'Catadores como protagonistas, com trabalho seguro, organização coletiva e remuneração justa.',
    accentColor: brandPalette.pink,
    ods: {
      number: 8,
      label: 'ODS 8',
      name: 'Trabalho Decente e Crescimento Econômico',
      color: '#A21942',
    },
  },
  {
    id: 'clareza-tecnica',
    number: '02',
    title: 'Clareza Técnica',
    description:
      'Diagnósticos objetivos, precificação real, indicadores consistentes e segurança nos planos de trabalho.',
    accentColor: brandPalette.cyan,
    ods: {
      number: 12,
      label: 'ODS 12',
      name: 'Consumo e Produção Responsáveis',
      color: '#BF8B2E',
    },
  },
  {
    id: 'viabilidade-real',
    number: '03',
    title: 'Viabilidade Real',
    description:
      'Soluções exequíveis, dimensionadas para o orçamento e a capacidade operacional de cada cidade e galpão.',
    accentColor: brandPalette.green,
    ods: {
      number: 11,
      label: 'ODS 11',
      name: 'Cidades e Comunidades Sustentáveis',
      color: '#FD9D24',
    },
  },
  {
    id: 'articulacao',
    number: '04',
    title: 'Articulação',
    description:
      'Conexão prática entre empresas, poder público e organizações de catadores com objetivos claros e resultados compartilhados.',
    accentColor: brandPalette.purple,
    ods: {
      number: 17,
      label: 'ODS 17',
      name: 'Parcerias e Meios de Implementação',
      color: '#19486A',
    },
  },
];
