import { FC } from 'react';

interface Metrics {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  todoTasks: number;
}

interface TaskMetricsProps {
  metrics: Metrics;
}

export const TaskMetrics: FC<TaskMetricsProps> = ({ metrics }) => {
  const metricCards = [
    { label: 'Total Tasks', value: metrics.totalTasks, color: 'blue' },
    { label: 'Completed', value: metrics.completedTasks, color: 'green' },
    { label: 'In Progress', value: metrics.inProgressTasks, color: 'yellow' },
    { label: 'To Do', value: metrics.todoTasks, color: 'gray', testId: 'todo-count' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metricCards.map((metric) => (
        <div
          key={metric.label}
          className={`bg-white rounded-lg p-4 shadow-sm border-l-4 border-${metric.color}-500`}
        >
          <div className="text-sm text-gray-600 mb-1">
            {metric.label}
          </div>
          <div 
            className={`text-2xl font-bold text-${metric.color}-600`}
            data-testid={metric.testId}
          >
            {metric.value}
          </div>
        </div>
      ))}
    </div>
  );
};