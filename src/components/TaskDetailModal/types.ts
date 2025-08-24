import { Id } from '../../../convex/_generated/dataModel';

export interface TaskDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskId: Id<'tasks'> | null;
}

export interface TaskSectionProps {
  title: string;
  children: React.ReactNode;
  icon?: string;
}

export interface ImplementationStepProps {
  step: {
    stepNumber: number;
    title: string;
    description: string;
    command?: string;
    expectedOutcome?: string;
  };
}

export interface ValidationItemProps {
  item: string;
  index: number;
}

export interface PriorityBadgeProps {
  priority: string;
}

export interface TagListProps {
  tags: string[];
}