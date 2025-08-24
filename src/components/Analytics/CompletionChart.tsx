import { FC } from 'react';

interface CompletionChartProps {
  completed: number;
  total: number;
}

export const CompletionChart: FC<CompletionChartProps> = ({ completed, total }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const hasNoTasks = total === 0;
  
  const getProgressColor = (percent: number): string => {
    if (percent >= 80) return 'bg-green-500';
    if (percent >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Completion Rate
      </h3>
      
      {hasNoTasks ? (
        <div className="text-gray-500 text-center py-8">
          No tasks
        </div>
      ) : (
        <>
          <div className="text-3xl font-bold text-center mb-4">
            {percentage}%
          </div>
          
          <div 
            className="w-full bg-gray-200 rounded-full h-8"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              data-testid="progress-fill"
              className={`${getProgressColor(percentage)} h-8 rounded-full transition-all duration-300`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          
          <div className="mt-4 text-sm text-gray-600 text-center">
            {completed} of {total} tasks completed
          </div>
        </>
      )}
    </div>
  );
};