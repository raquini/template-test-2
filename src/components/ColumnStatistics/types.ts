export interface ColumnStatisticsData {
  columnId: string;
  columnName: string;
  taskCount: number;
  totalEstimatedMinutes: number;
  totalActualMinutes: number;
  priorityCounts: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

export interface ColumnStatisticsProps {
  statistics: ColumnStatisticsData;
  isCompact?: boolean;
}