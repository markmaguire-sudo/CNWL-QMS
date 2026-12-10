export type NavSection =
  | 'overview'
  | 'diagnostic'
  | 'case-studies'
  | 'workspace'
  | 'scenarios'
  | 'support';

export type QmsDisciplineId = 'planning' | 'control' | 'improvement' | 'assurance';

export type WorkspaceTemplateTab = 'plan' | 'control' | 'pdsa';

export interface QmsElement {
  id: QmsDisciplineId;
  number: string;
  title: string;
  shortLabel: string;
  accentHex: string;
  textInkHex: string;
  softTintBg: string;
  corePurpose: string;
  typicalActivities: string[];
  whenMissingWarning: string;
  cnwlExample: string;
  recommendedTemplate: WorkspaceTemplateTab;
  templateLabel: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
}

export interface DiagnosticSituation {
  id: string;
  serviceContext: string;
  situation: string;
  symptomSummary: string;
  discipline: QmsDisciplineId;
  whyItFits: string;
  practicalResponse: string;
  whatToAvoid: string;
  targetTemplate: WorkspaceTemplateTab;
  targetTemplateLabel: string;
}

export interface TriageStepOption {
  label: string;
  detail: string;
  nextStepId?: string;
  resultDiscipline?: QmsDisciplineId;
  customSummary?: string;
  customResponse?: string;
  customAvoid?: string;
}

export interface TriageQuestion {
  id: string;
  stepNumber: number;
  question: string;
  helperText: string;
  options: TriageStepOption[];
}

export interface CaseStudyStep {
  discipline: QmsDisciplineId;
  headline: string;
  narrative: string;
  keyAction: string;
}

export interface CaseStudyMetric {
  label: string;
  before: string;
  after: string;
  note: string;
  improvementRatio?: number; // 0 to 100 for clean visual comparison
  beforeRatio?: number;
}

export interface CaseStudy {
  id: string;
  number: string;
  serviceSetting: string;
  title: string;
  challengeSummary: string;
  steps: CaseStudyStep[];
  beforeSummary: string[];
  afterSummary: string[];
  metrics: CaseStudyMetric[];
  keyTakeaway: string;
}

export interface TeamHeaderData {
  serviceName: string;
  leadName: string;
  reviewDate: string;
}

export interface QualityPlanData {
  purposeAndScope: string;
  serviceUserInput: string;
  coreStandards: string;
  keyMeasures: string[];
  bottlenecksAndRisks: string;
  reviewRhythm: string;
}

export interface ControlMatrixRow {
  id: string;
  coreProcess: string;
  checkFrequency: string;
  inControlStandard: string;
  immediateLocalAction: string;
  escalationTriggerOwner: string;
}

export interface PdsaRecordData {
  aim: string;
  plan: string;
  measureOutcome: string;
  measureProcess: string;
  measureBalancing: string;
  doNotes: string;
  studyNotes: string;
  actDecision: 'adopt' | 'adapt' | 'abandon' | '';
  actNotes: string;
}

export interface WorkspaceState {
  version: number;
  updatedAt: string;
  teamHeader: TeamHeaderData;
  qualityPlan: QualityPlanData;
  controlMatrix: ControlMatrixRow[];
  pdsaRecord: PdsaRecordData;
}

export interface PracticeOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface PracticeScenario {
  id: string;
  number: string;
  setting: string;
  topic: string;
  prompt: string;
  options: PracticeOption[];
  takeaway: string;
}

export interface SupportContact {
  id: string;
  teamName: string;
  focus: string;
  whenToContact: string;
  firstQuestionToAsk: string;
}
