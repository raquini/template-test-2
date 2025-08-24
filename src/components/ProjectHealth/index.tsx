import { FC } from 'react';
import { ProjectHealthProps } from './types';
import { MetricCard } from './MetricCard';
import { HealthBadge } from './HealthBadge';

const HealthSummary: FC<{ totalTasks: number; estimatedHours: number }> = ({
  totalTasks,
  estimatedHours,
}) => (
  <div className="pt-2 border-t">
    <div className="flex justify-between text-sm">
      <span className="text-gray-600">Total Tasks</span>
      <span className="font-medium">{totalTasks}</span>
    </div>
    <div className="flex justify-between text-sm mt-1">
      <span className="text-gray-600">Estimated Time</span>
      <span className="font-medium">{estimatedHours}h</span>
    </div>
  </div>
);

export const ProjectHealth: FC<ProjectHealthProps> = ({
  health,
  isCompact = false,
}) => {
  if (!health) return null;

  if (isCompact) {
    return (
      <HealthBadge
        health={health.health}
        isCompact={true}
        completionRate={health.metrics.completionRate}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Project Health</h3>
        <HealthBadge health={health.health} />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          label="Completion"
          value={`${health.metrics.completionRate}%`}
          color="text-blue-600"
        />
        <MetricCard
          label="Velocity"
          value={`${health.metrics.velocityScore}%`}
          color="text-green-600"
        />
        <MetricCard
          label="In Progress"
          value={health.metrics.inProgressTasks}
          color="text-yellow-600"
        />
        <MetricCard
          label="Blocked"
          value={health.metrics.blockedTasks}
          color="text-red-600"
        />
      </div>
      
      <HealthSummary
        totalTasks={health.metrics.totalTasks}
        estimatedHours={health.timeMetrics.totalEstimatedHours}
      />
    </div>
  );
};