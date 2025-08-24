import { FC } from 'react';
import { TaskActionsProps } from './types';

export const TaskActions: FC<TaskActionsProps> = ({ task }) => {
  const isCompleted = !!task.completedAt;
  const isInProgress = !!task.startedAt && !task.completedAt;
  
  const getStatusIcon = () => {
    if (isCompleted) return '✅';
    if (isInProgress) return '🚧';
    return '📝';
  };
  
  const getStatusText = () => {
    if (isCompleted) return 'Completed';
    if (isInProgress) return 'In Progress';
    return 'Not Started';
  };
  
  const getAssigneeDisplay = () => {
    if (!task.assignedTo) return 'Unassigned';
    if (task.assignedTo === 'ai') return '🤖 AI';
    if (task.assignedTo === 'human') return '👤 Human';
    return task.assignedTo;
  };

  return (
    <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
      <div className="flex items-center gap-2 text-xs text-gray-600">
        <span>{getStatusIcon()}</span>
        <span>{getStatusText()}</span>
      </div>
      
      <div className="text-xs text-gray-600">
        {getAssigneeDisplay()}
      </div>
    </div>
  );
};