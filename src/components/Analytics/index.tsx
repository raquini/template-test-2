import { FC } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';
import { TaskMetrics } from './TaskMetrics';
import { CompletionChart } from './CompletionChart';
import { ColumnDistribution } from './ColumnDistribution';

interface AnalyticsProps {
  boardId?: Id<'boards'>;
}

export const Analytics: FC<AnalyticsProps> = ({ boardId }) => {
  const analytics = useQuery(api.analytics.getAnalytics, { boardId });

  if (!analytics) {
    return (
      <div className="bg-gray-50 rounded-lg p-8">
        <div className="text-center text-gray-600">
          Loading analytics...
        </div>
      </div>
    );
  }

  if (analytics.totalTasks === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Analytics Dashboard
        </h2>
        <div className="text-center text-gray-600">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">
        Analytics Dashboard
      </h2>
      
      <TaskMetrics metrics={analytics} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CompletionChart 
          completed={analytics.completedTasks} 
          total={analytics.totalTasks}
        />
        <ColumnDistribution distribution={analytics.distribution} />
      </div>
    </div>
  );
};