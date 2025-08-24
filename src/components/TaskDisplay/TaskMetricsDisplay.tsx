import { FC } from 'react';

interface TaskMetricsDisplayProps {
  implementationSteps?: any[];
  acceptanceCriteria?: { criteria?: any[] };
  testSpecs?: { unit?: { coverage?: number } };
}

export const TaskMetricsDisplay: FC<TaskMetricsDisplayProps> = ({
  implementationSteps,
  acceptanceCriteria,
  testSpecs
}) => {
  return (
    <div className="flex flex-wrap gap-4 text-xs">
      {implementationSteps && implementationSteps.length > 0 && (
        <span className="flex items-center gap-1">
          <span className="text-gray-500">📋</span>
          <span className="text-gray-600">
            {implementationSteps.length} implementation steps
          </span>
        </span>
      )}
      {acceptanceCriteria?.criteria && acceptanceCriteria.criteria.length > 0 && (
        <span className="flex items-center gap-1">
          <span className="text-green-600">✅</span>
          <span className="text-gray-600">
            {acceptanceCriteria.criteria.length} acceptance criteria
          </span>
        </span>
      )}
      {testSpecs?.unit?.coverage && (
        <span className="flex items-center gap-1">
          <span className="text-gray-500">📝</span>
          <span className="text-gray-600">
            {testSpecs.unit.coverage}% test coverage
          </span>
        </span>
      )}
    </div>
  );
};