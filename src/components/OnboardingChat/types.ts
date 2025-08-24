export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface ProjectPlan {
  boardName: string;
  applicationDescription: string;
  keyFeatures: string[];
  architecture: string;
  implementationApproach: string;
  developmentPhases: {
    phase: string;
    description: string;
    deliverables: string[];
  }[];
  technicalConsiderations: string[];
  suggestedTasks?: {
    title: string;
    description: string;
    priority: 'critical' | 'high' | 'medium' | 'low';
  }[];
  // Meta-application specific fields
  projectType?: 'web-app' | 'mobile-app' | 'api' | 'library' | 'other';
  techStack?: string[];
  teamSize?: 'solo' | 'small' | 'medium' | 'large';
  timeline?: string;
  boardStructure: {
    columns: Array<{
      name: string;
      description: string;
      order: number;
    }>;
    initialTasks?: Array<{
      title: string;
      description: string;
      column: string;
      priority: 'critical' | 'high' | 'medium' | 'low';
    }>;
  };
  contextFiles: {
    claudeMd: string;
    contextMd: string;
    readmeMd: string;
    envLocal: string;
  };
}

export type CreationStep = 'chat' | 'review' | 'creating' | 'complete';

export interface AIProcessingState {
  isProcessing: boolean;
  error: string | null;
  currentAction?: string;
}

export interface OnboardingChatProps {
  onComplete: () => void;
}