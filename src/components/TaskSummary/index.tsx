import { FC } from 'react';
import { TaskSummaryProps } from './types';
import { TaskHeader } from './TaskHeader';
import { KeyPointSection } from './KeyPointSection';
import { ImplementationSteps } from './ImplementationSteps';
import { ExpertiseTags } from './ExpertiseTags';

export const TaskSummary: FC<TaskSummaryProps> = ({ task }) => (
  <div className="bg-gradient-to-r from-gray-800 to-gray-850 rounded-lg p-6 space-y-4 border border-gray-700">
    <TaskHeader 
      taskId={task.taskId}
      priority={task.priority}
      estimatedMinutes={task.estimatedMinutes}
    />

    <KeyPointSection 
      icon="🎯"
      title="Problem"
      content={task.problemStatement}
      className="bg-gray-900/70 border border-gray-700"
    />

    <KeyPointSection 
      icon="💡"
      title="Solution"
      content={task.implementationApproach}
      className="bg-gray-900/70 border border-gray-700"
    />

    <KeyPointSection 
      icon="💎"
      title="Business Value"
      content={task.businessValue}
      className="bg-gray-900/70 border border-gray-700"
    />

    <ImplementationSteps steps={task.implementationSteps} />

    <ExpertiseTags tags={task.requiredExpertise} />
  </div>
);