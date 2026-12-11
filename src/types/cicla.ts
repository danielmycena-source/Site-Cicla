export type SolutionId =
  | 'coleta-seletiva'
  | 'contratacao-municipal'
  | 'desenvolvimento-cooperativas'
  | 'monitoramento-investimentos';

export type AudienceProfile =
  | 'prefeitura'
  | 'empresa'
  | 'instituto'
  | 'fundacao'
  | 'cooperativa'
  | 'associacao'
  | 'outro';

export interface ContractableSolution {
  id: SolutionId;
  number: string;
  title: string;
  targetAudience: string;
  accentColor: string;
  bgTint: string;
  problemsSolved: string[];
  deliverables: string[];
  ctaText: string;
  whatsappMessage: string;
  preselectedProfile: AudienceProfile;
}

export interface TargetAudienceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  iconName: 'Building2' | 'Factory' | 'Users' | 'HeartHandshake';
  relatedSolutions: string;
}

export interface CredentialMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  iconName: 'Calendar' | 'Award' | 'Users' | 'MapPin';
}

export interface CaseStudy {
  id: string;
  category: 'Prefeituras' | 'Empresas';
  title: string;
  clientOrProgram: string;
  period: string;
  contextAndProblem: string;
  actionPerformed: string;
  projectScale: string;
  achievedResults: string;
  relatedSolutions: string[];
}

export interface AuthorizedTestimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  photoUrl?: string;
  authorizedQuote: string;
  authorized: boolean;
}

export interface ODSItem {
  number: number;
  label: string;
  name: string;
  color: string;
}

export interface ValorMarcaCicla {
  id: string;
  number: string;
  title: string;
  description: string;
  accentColor: string;
  ods: ODSItem;
}

export interface EvaluationFormData {
  nome: string;
  organizacao: string;
  perfil: AudienceProfile | '';
  email: string;
  whatsapp: string;
  assunto: string;
  principalDesafio: string;
  consentimentoDados: boolean;
}
