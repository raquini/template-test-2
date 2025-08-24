import { FC } from 'react';
import { TaskMetricsProps } from './types';
import { TaskProgress } from './TaskProgress';
import { formatTime } from './utils';

export const TaskMetrics: FC<TaskMetricsProps> = ({ task }) => {

  return (
    <div className="space-y-2 mb-3">
      <div className="flex justify-between text-xs text-gray-600">
        <span>⏱️ Est: {formatTime(task.estimatedMinutes)}</span>
        {task.actualMinutes && (
          <span>Actual: {formatTime(task.actualMinutes)}</span>
        )}
      </div>
      
      {task.implementationSteps && (
        <div className="text-xs text-gray-600">
          📋 {task.implementationSteps.length} steps
        </div>
      )}
      
      {task.acceptanceCriteria && (
        <div className="text-xs text-gray-600">
          ✅ {task.acceptanceCriteria.criteria.length} criteria
        </div>
      )}
      
      {task.testSpecs?.unit && (
        <div className="text-xs text-gray-600">
          🧪 {task.testSpecs.unit.coverage}% coverage
        </div>
      )}
      
      <TaskProgress 
        actualMinutes={task.actualMinutes} 
        estimatedMinutes={task.estimatedMinutes} 
      />
    </div>
  );
};