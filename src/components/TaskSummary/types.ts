export interface TaskSummaryProps {
  task: {
    taskId: string;
    title: string;
    priority: string;
    estimatedMinutes: number;
    problemStatement: string;
    businessValue: string;
    implementationApproach: string;
    implementationSteps: Array<{
      stepNumber: number;
      title: string;
      description: string;
    }>;
    requiredExpertise: string[];
    tags?: string[];
  };
}

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';

export interface PriorityIndicatorProps {
  priority: PriorityLevel;
}

export interface TimeEstimateProps {
  minutes: number;
}

export interface KeyPointProps {
  title: string;
  content: string;
  icon?: string;
}