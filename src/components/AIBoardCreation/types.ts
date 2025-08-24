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
  githubOwner?: string;
  githubRepo?: string;
}

export interface AIBoardCreationProps {
  isOpen: boolean;
  onClose: () => void;
}

export type CreationStep = 'chat' | 'review' | 'creating';

export interface AIProcessingState {
  isProcessing: boolean;
  error: string | null;
  retryCount: number;
}