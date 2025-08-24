import { FC } from 'react';

interface DeprecatedTaskItemProps {
  task: {
    taskId: string;
    title: string;
    priority: string;
    deprecationReason?: string;
    deprecatedAt?: number;
    deprecatedBy?: string;
    column: string;
  };
  formatDate: (timestamp: number) => string;
}

export const DeprecatedTaskItem: FC<DeprecatedTaskItemProps> = ({
  task,
  formatDate
}) => {
  const priorityColors = {
    critical: 'bg-red-100 text-red-700 border-red-200',
    high: 'bg-orange-100 text-orange-700 border-orange-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-green-100 text-green-700 border-green-200'
  };
  
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-gray-50">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-gray-600">{task.taskId}</span>
          <span className={`px-2 py-0.5 text-xs rounded-full border ${
            priorityColors[task.priority as keyof typeof priorityColors] || 
            priorityColors.medium
          }`}>
            {task.priority}
          </span>
          <span className="text-xs text-gray-500">
            Was in: {task.column.replace(/_/g, ' ')}
          </span>
        </div>
      </div>
      <h3 className="font-medium text-gray-900 mb-2">{task.title}</h3>
      <div className="bg-white border border-gray-200 rounded p-3 mb-2">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">Reason:</span> {task.deprecationReason || 'No reason provided'}
        </p>
      </div>
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span>Deprecated by: {task.deprecatedBy || 'Unknown'}</span>
        <span>Date: {task.deprecatedAt ? formatDate(task.deprecatedAt) : 'Unknown'}</span>
      </div>
    </div>
  );
};