export type SectionId =
  | 'start'
  | 'mps'
  | 'role'
  | 'cv'
  | 'devices'
  | 'glossary'
  | 'practice';

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
  readonly shortLabel: string;
}

export interface ChecklistItem {
  readonly id: string;
  readonly label: string;
  readonly note: string;
}

export interface ProcessStep {
  readonly stepNumber: number;
  readonly title: string;
  readonly detail: string;
}

export interface OwnershipStake {
  readonly name: string;
  readonly percentage: number;
  readonly role: string;
  readonly colorHex: string;
}

export interface ConceptCard {
  readonly term: string;
  readonly simpleMeaning: string;
  readonly whyItMatters: string;
}

export interface KeyStat {
  readonly value: string;
  readonly label: string;
  readonly context: string;
}

export interface FatalHazard {
  readonly number: number;
  readonly title: string;
  readonly plainExplanation: string;
  readonly howYouStaySafe: string;
}

export interface CvTermBreakdown {
  readonly term: string;
  readonly explanation: string;
}

export interface CvBulletGuide {
  readonly id: string;
  readonly exactBullet: string;
  readonly whatItMeans: string;
  readonly termsInside: readonly CvTermBreakdown[];
  readonly howToSayIt: string;
}

export interface CvSectionGuide {
  readonly id: string;
  readonly roleTitle: string;
  readonly organization: string;
  readonly period: string;
  readonly bigPictureTip: string;
  readonly bullets: readonly CvBulletGuide[];
}

export interface DeviceGuide {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly iconKey: 'handheld' | 'container' | 'scanner' | 'reachstacker' | 'crane';
  readonly summary: string;
  readonly howItWorks: readonly string[];
  readonly interviewTip: string;
  readonly videoLinks: readonly {
    readonly title: string;
    readonly url: string;
    readonly watchFor: string;
  }[];
}

export type GlossaryCategory = 'All' | 'MPS and Port' | 'Machines and Tech' | 'Safety' | 'Your CV';

export interface GlossaryEntry {
  readonly acronym: string;
  readonly fullName: string;
  readonly category: Exclude<GlossaryCategory, 'All'>;
  readonly explanation: string;
}

export interface InterviewQuestion {
  readonly id: string;
  readonly question: string;
  readonly whyTheyAsk: string;
  readonly sampleAnswer: string;
}

export interface QuizQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanation: string;
}
