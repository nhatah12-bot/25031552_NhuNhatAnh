export type AttachmentKind = 'image' | 'pdf' | 'video' | 'link';

export interface ProjectAttachment {
  id: string;
  kind: AttachmentKind;
  title: string;
  url: string;
  fileName?: string;
  fileSize?: number;
  note?: string;
  addedAt: string;
}

export interface FolderNode {
  name: string;
  note: string;
  children?: FolderNode[];
}

export interface SearchOperatorRow {
  operator: string;
  syntaxExample: string;
  purpose: string;
}

export interface SourceEvaluationRow {
  id: string;
  sourceTitle: string;
  sourceType: string;
  reliability: string;
  accuracy: string;
  relevanceNote: string;
}

export interface PromptComparison {
  contextTopic: string;
  initialPrompt: string;
  initialLimitation: string;
  improvedPrompt: string;
  advancedPrompt?: string;
  aiOutputSummary: string;
  keyTakeaways: string[];
}

export interface PromptTaskItem {
  id: string;
  taskLabel: string;
  situation: string;
  basicPrompt: string;
  improvedPrompt: string;
  advancedPrompt: string;
  resultHighlight: string;
}

export interface TeamTaskRow {
  id: string;
  taskName: string;
  toolUsed: string;
  rolePlaceholder: string;
  progressStatus: string;
}

export interface CreativeWorkflowStep {
  stepNumber: string;
  stage: string;
  description: string;
}

export interface EthicsPrinciple {
  title: string;
  analysis: string;
}

export type ProjectSpecialModule =
  | {
      type: 'folder-structure';
      rootLabel: string;
      namingConvention: string;
      tree: FolderNode[];
    }
  | {
      type: 'academic-search';
      operators: SearchOperatorRow[];
      evaluationCriteria: string[];
      sourcesTable: SourceEvaluationRow[];
    }
  | {
      type: 'prompt-engineering';
      frameworkFormula: string[];
      evaluationCriteria?: string[];
      tasks?: PromptTaskItem[];
      comparison: PromptComparison;
    }
  | {
      type: 'team-collaboration';
      platformSummary: string;
      tasks: TeamTaskRow[];
    }
  | {
      type: 'ai-content-creation';
      conceptTitle: string;
      targetAudience: string;
      workflowSteps: CreativeWorkflowStep[];
      evaluationNote: string;
    }
  | {
      type: 'ai-ethics';
      principles: EthicsPrinciple[];
      personalCommitment: string;
    };

export interface ProjectItem {
  id: string;
  numberLabel: string;
  shortTitle: string;
  assignmentTitle: string;
  shortDescription: string;
  coverImage: string;
  coverAlt: string;
  objectives: string;
  requirements: string;
  process: string[];
  tools: string[];
  evidenceSummary: string;
  results: string;
  lessons: string;
  specialModule: ProjectSpecialModule;
  attachments: ProjectAttachment[];
}

export interface PersonalValue {
  id: string;
  englishTitle: string;
  vietnameseSubtitle: string;
  description: string;
}

export interface ProfileInfo {
  fullName: string;
  subtitle: string;
  slogan: string;
  major: string;
  courseName: string;
  bio: string;
  studyFocus: string;
  interests: string;
  futureOrientation: string;
  avatarUrl: string;
  isPlaceholderAvatar: boolean;
}

export interface SkillItem {
  id: string;
  englishName: string;
  vietnameseName: string;
  description: string;
}

export interface ReflectionData {
  learningJourney: string;
  skillsDeveloped: SkillItem[];
  challengesAndImprovements: string;
  futureGoals: string;
  closingQuote: string;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  label: string;
  url: string;
}

export interface ContactInfo {
  fullName: string;
  email: string;
  schoolAndFaculty: string;
  studentIdPlaceholder: string;
  academicYearPlaceholder: string;
  location: string;
  links: SocialLinkItem[];
}

export interface PortfolioData {
  version: number;
  lastUpdated: string;
  profile: ProfileInfo;
  personalValues: PersonalValue[];
  projects: ProjectItem[];
  reflection: ReflectionData;
  contact: ContactInfo;
}
