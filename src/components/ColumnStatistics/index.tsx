import { FC } from 'react';
import { ColumnStatisticsProps } from './types';

export const ColumnStatistics: FC<ColumnStatisticsProps> = ({
  statistics,
  isCompact = false,
}) => {
  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getPriorityColor = (priority: string): string => {
    const colors = {
      critical: 'bg-red-100 text-red-700',
      high: 'bg-orange-100 text-orange-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-gray-100 text-gray-700',
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-100';
  };

  if (isCompact) {
    return (
      <div className="flex items-center gap-2 text-xs">
        <span className="text-gray-500">Tasks</span>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
      <div className="flex justify-between items-center">
        <h4 className="font-medium text-gray-700">
          {statistics.columnName}
        </h4>
        <span className="text-sm font-bold text-gray-900">
          {statistics.taskCount} tasks
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <span className="text-gray-500">Est:</span>
          <span className="ml-1 font-medium">
            {formatTime(statistics.totalEstimatedMinutes)}
          </span>
        </div>
        {statistics.totalActualMinutes > 0 && (
          <div>
            <span className="text-gray-500">Actual:</span>
            <span className="ml-1 font-medium">
              {formatTime(statistics.totalActualMinutes)}
            </span>
          </div>
        )}
      </div>
      
      <div className="flex gap-1">
        {Object.entries(statistics.priorityCounts).map(([priority, count]) => (
          count > 0 && (
            <span
              key={priority}
              className={`px-2 py-1 rounded text-xs ${getPriorityColor(priority)}`}
            >
              {count} {priority}
            </span>
          )
        ))}
      </div>
    </div>
  );
};