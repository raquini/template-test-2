export type WizardStep = 'welcome' | 'convex' | 'optional' | 'complete';

export interface WizardStepConfig {
  id: WizardStep;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface SetupConfiguration {
  convexUrl?: string;
  githubToken?: string;
  githubOwner?: string;
  aiApiKey?: string;
  aiProvider?: 'anthropic' | 'openai' | 'none';
}

export interface WizardStepProps {
  configuration: SetupConfiguration;
  onConfigChange: (config: Partial<SetupConfiguration>) => void;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}