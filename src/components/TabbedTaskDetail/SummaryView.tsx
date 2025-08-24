import { FC } from 'react';
import { SummaryViewProps } from './types';
import { TaskSummary } from '../TaskSummary';
import { TaskOverviewSection } from '../TaskDetailModal/TaskOverviewSection';
import { TaskImplementationSection } from '../TaskDetailModal/TaskImplementationSection';
import { TaskValidationSection } from '../TaskDetailModal/TaskValidationSection';

export const SummaryView: FC<SummaryViewProps> = ({ task }) => {
  return (
    <div className="space-y-6">
      <TaskSummary task={task} />
      <TaskOverviewSection task={task} />
      <TaskImplementationSection task={task} />
      <TaskValidationSection task={task} />
    </div>
  );
};