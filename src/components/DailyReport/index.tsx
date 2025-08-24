import { FC } from 'react';
import { DailyReportProps } from './types';
import { StatCard } from './StatCard';
import { RecommendationsList } from './RecommendationsList';
import { DeadlinesList } from './DeadlinesList';
import { Button, Card, CardContent, CardHeader, CardTitle } from "../../lib/ui-lib";

export const DailyReport: FC<DailyReportProps> = ({
  report,
  onOptimizePriorities,
  isOptimizing,
}) => {
  if (!report) return null;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Daily Report - {report.date}</CardTitle>
          <Button
            onClick={onOptimizePriorities}
            disabled={isOptimizing}
            variant="outline"
            size="sm"
          >
            {isOptimizing ? 'Optimizing...' : '🎯 Optimize Priorities'}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard emoji="✅" value={report.summary.tasksCompleted} label="Completed" />
          <StatCard emoji="🚀" value={report.summary.tasksStarted} label="Started" />
          <StatCard emoji="📊" value={report.summary.totalActivities} label="Activities" />
          <StatCard emoji="👥" value={report.summary.uniqueContributors} label="Contributors" />
        </div>
        
        <RecommendationsList recommendations={report.recommendations} />
        <DeadlinesList deadlines={report.upcomingDeadlines} />
      </CardContent>
    </Card>
  );
};