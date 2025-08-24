import { AIExecutableTask } from '@/types/ai-task.types';

export interface TaskFormProps {
  initialTask?: Partial<AIExecutableTask>;
  onSubmit: (task: AIExecutableTask) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export interface TaskFormState {
  task: Partial<AIExecutableTask>;
  errors: Record<string, string>;
  activeSection: TaskFormSection;
}

export type TaskFormSection = 
  | 'metadata'
  | 'context'
  | 'implementation'
  | 'testing'
  | 'acceptance';