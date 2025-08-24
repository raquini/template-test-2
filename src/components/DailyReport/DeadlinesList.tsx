import { FC } from 'react';

interface DeadlineTask {
  taskId: string;
  title: string;
  estimatedHours: number;
  priority: string;
}

interface DeadlinesListProps {
  deadlines: DeadlineTask[];
}

export const DeadlinesList: FC<DeadlinesListProps> = ({
  deadlines,
}) => {
  if (deadlines.length === 0) return null;

  const getPriorityStyles = (priority: string): string => {
    if (priority === 'critical') return 'bg-red-100 text-red-700';
    if (priority === 'high') return 'bg-orange-100 text-orange-700';
    if (priority === 'medium') return 'bg-yellow-100 text-yellow-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="pt-3 border-t">
      <h4 className="text-sm font-semibold text-gray-700 mb-2">
        High-Effort Tasks
      </h4>
      <div className="space-y-1">
        {deadlines.slice(0, 3).map((task) => (
          <div key={task.taskId} className="flex justify-between text-sm">
            <span className="text-gray-600 truncate flex-1">
              {task.title}
            </span>
            <span className={`
              ml-2 px-2 py-0.5 rounded text-xs font-medium
              ${getPriorityStyles(task.priority)}
            `}>
              {task.estimatedHours}h
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};