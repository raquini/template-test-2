import { FC } from 'react';

interface TaskProgressProps {
  actualMinutes?: number;
  estimatedMinutes: number;
}

export const TaskProgress: FC<TaskProgressProps> = ({ 
  actualMinutes, 
  estimatedMinutes 
}) => {
  const getProgress = (): number => {
    if (!actualMinutes) return 0;
    return Math.min(100, (actualMinutes / estimatedMinutes) * 100);
  };

  const progress = getProgress();

  if (progress === 0) return null;

  return (
    <div className="w-full bg-gray-200 rounded-full h-1.5">
      <div 
        className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
};