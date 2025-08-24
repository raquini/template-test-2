import { Id } from '../../../convex/_generated/dataModel';

export interface TaskData {
  _id: Id<'tasks'>;
  title: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  tags: string[];
  assignee?: string;
  [key: string]: any; // Allow additional properties
}

export interface TaskDisplayProps {
  task: TaskData;
  onClick?: (taskId: Id<'tasks'>) => void;
  isCompact?: boolean;
}

export interface TaskHeaderProps {
  task: TaskData;
  isCompact?: boolean;
}

export interface TaskMetricsProps {
  task: TaskData;
}

export interface TaskTagsProps {
  tags: string[];
}

export interface TaskActionsProps {
  task: TaskData;
}