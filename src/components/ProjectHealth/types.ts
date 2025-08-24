export interface ProjectHealthData {
  metrics: {
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    blockedTasks: number;
    completionRate: number;
    velocityScore: number;
  };
  priorityDistribution: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  timeMetrics: {
    totalEstimatedHours: number;
    totalActualHours: number;
    averageTaskTime: number;
  };
  health: string;
}

export interface ProjectHealthProps {
  health: ProjectHealthData | null | undefined;
  isCompact?: boolean;
}