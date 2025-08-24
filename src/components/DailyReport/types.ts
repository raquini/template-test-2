export interface DailyReportData {
  date: string;
  summary: {
    tasksCompleted: number;
    tasksStarted: number;
    totalActivities: number;
    uniqueContributors: number;
  };
  upcomingDeadlines: Array<{
    taskId: string;
    title: string;
    estimatedHours: number;
    priority: string;
  }>;
  recommendations: string[];
}

export interface DailyReportProps {
  report: DailyReportData | null | undefined;
  onOptimizePriorities?: () => void;
  isOptimizing?: boolean;
}