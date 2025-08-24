import { FC } from 'react';
import { DeprecatedTaskItem } from './DeprecatedTaskItem';

interface DeprecatedTask {
  _id: string;
  taskId: string;
  title: string;
  priority: string;
  deprecationReason?: string;
  deprecatedAt?: number;
  deprecatedBy?: string;
  column: string;
}

interface DeprecatedTasksListProps {
  tasks: DeprecatedTask[];
  formatDate: (timestamp: number) => string;
}

export const DeprecatedTasksList: FC<DeprecatedTasksListProps> = ({
  tasks,
  formatDate
}) => {
  if (tasks.length === 0) {
    return (
      <div className="p-12 text-center text-gray-500">
        <p className="text-lg">No deprecated tasks</p>
        <p className="text-sm mt-2">Tasks marked as deprecated will appear here</p>
      </div>
    );
  }
  
  return (
    <div className="p-6 overflow-y-auto max-h-[70vh]">
      <div className="space-y-4">
        {tasks.map((task) => (
          <DeprecatedTaskItem
            key={task._id}
            task={task}
            formatDate={formatDate}
          />
        ))}
      </div>
    </div>
  );
};