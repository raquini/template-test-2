export type Template = 'web-app' | 'mobile-app' | 'library' | 'api-service' | 'data-pipeline' | 'ml-project';

export interface NewBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface BoardFormData {
  boardName: string;
  applicationDescription: string;
  keyFeatures: string[];
  selectedTemplate: Template | '';
  githubOwner: string;
  githubRepo: string;
  isConnectingRepo: boolean;
}

export interface TemplateOption {
  value: Template;
  label: string;
  description: string;
}

export const templates: TemplateOption[] = [
  { value: 'web-app', label: 'Web Application', description: 'Full-stack web development' },
  { value: 'mobile-app', label: 'Mobile App', description: 'iOS/Android development' },
  { value: 'library', label: 'Library', description: 'Reusable package or module' },
  { value: 'api-service', label: 'API Service', description: 'REST or GraphQL service' },
  { value: 'data-pipeline', label: 'Data Pipeline', description: 'ETL or data processing' },
  { value: 'ml-project', label: 'ML Project', description: 'Machine learning model' }
];