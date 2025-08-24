export interface ProjectInfo {
  name: string;
  description: string;
  type: 'web-app' | 'mobile-app' | 'api' | 'library' | 'other';
  techStack: string[];
  teamSize: 'solo' | 'small' | 'medium' | 'large';
  timeline: string;
  goals: string[];
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface OnboardingState {
  currentStep: number;
  projectInfo: Partial<ProjectInfo>;
  boardCreated: boolean;
  boardId?: string;
  error?: string;
}

export interface StepProps {
  projectInfo: Partial<ProjectInfo>;
  onUpdate: (updates: Partial<ProjectInfo>) => void;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}