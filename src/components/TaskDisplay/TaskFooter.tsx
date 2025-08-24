import { FC } from 'react';
import { formatTime } from './utils';

interface TaskFooterProps {
  actualMinutes?: number;
  startedAt?: number;
  completedAt?: number;
  assignedTo?: string;
}

export const TaskFooter: FC<TaskFooterProps> = ({
  actualMinutes,
  startedAt,
  completedAt,
  assignedTo
}) => {
  return (
    <div className="flex items-center justify-between text-xs">
      <div className="flex items-center gap-3">
        {actualMinutes && (
          <span className="flex items-center gap-1 text-gray-600">
            <span>⏱️</span>
            <span>Actual: {formatTime(actualMinutes)}</span>
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {startedAt && !completedAt && (
          <span className="flex items-center gap-1 text-orange-600 font-medium">
            <span>🏗️</span>
            <span>In Progress</span>
          </span>
        )}
        {!startedAt && (
          <span className="text-gray-400">Not Started</span>
        )}
        {assignedTo && (
          <span className="flex items-center gap-1 text-gray-600">
            <span>🤖</span>
            <span>AI</span>
          </span>
        )}
      </div>
    </div>
  );
};