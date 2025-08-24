import { FC } from 'react';
import { TaskHeaderProps } from './types';

export const TaskHeader: FC<TaskHeaderProps> = ({ task, isCompact }) => {
  const priorityBadges = {
    critical: '🔴',
    high: '🟠',
    medium: '🟡',
    low: '⚪'
  };

  const truncateTitle = (title: string, maxLength: number = 60) => {
    if (title.length <= maxLength) return title;
    return `${title.substring(0, maxLength)}...`;
  };

  return (
    <div className="mb-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className={`font-semibold ${isCompact ? 'text-sm' : 'text-base'}`}>
          {truncateTitle(task.title, isCompact ? 40 : 60)}
        </h3>
        <span className="text-lg" aria-label={`Priority: ${task.priority}`}>
          {priorityBadges[task.priority]}
        </span>
      </div>
      
      {!isCompact && task.taskId && (
        <p className="text-xs text-gray-500 mt-1">
          {task.taskId}
        </p>
      )}
      
      {!isCompact && task.problemStatement && (
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {task.problemStatement}
        </p>
      )}
    </div>
  );
};