import { FC } from 'react';
import { formatTimeEstimate, getPriorityColor, getPriorityIcon } from './utils';

interface TaskHeaderProps {
  taskId: string;
  priority: string;
  estimatedMinutes: number;
}

export const TaskHeader: FC<TaskHeaderProps> = ({ taskId, priority, estimatedMinutes }) => (
  <div className="flex items-start justify-between">
    <div className="flex-1">
      <div className="flex items-center gap-3 mb-2">
        <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getPriorityColor(priority)}`}>
          {getPriorityIcon(priority)} {priority.toUpperCase()}
        </span>
        <span className="px-3 py-1 bg-blue-950/50 text-blue-400 border border-blue-800 rounded-full text-sm font-medium">
          ⏱️ {formatTimeEstimate(estimatedMinutes)}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-gray-100 mb-1">
        {taskId}
      </h3>
    </div>
  </div>
);