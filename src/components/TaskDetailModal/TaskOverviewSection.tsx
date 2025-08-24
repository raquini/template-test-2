import { FC } from 'react';

interface TaskOverviewSectionProps {
  task: any;
}

export const TaskOverviewSection: FC<TaskOverviewSectionProps> = ({ task }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours} hours${mins > 0 ? ` ${mins} min` : ''}` : `${mins} min`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{task.taskId}</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          <span className="text-sm text-gray-600">
            {formatTime(task.estimatedMinutes)}
          </span>
        </div>
        {task.assignedTo && (
          <span className="text-sm text-gray-600">Assigned to: {task.assignedTo}</span>
        )}
        {!task.assignedTo && (
          <span className="text-sm text-gray-400">Not assigned</span>
        )}
      </div>

      <Section title="Problem Statement" content={task.problemStatement} />
      <Section title="Business Value" content={task.businessValue} />
      <Section title="User Story" content={task.userStory} />
      <TagSection tags={task.tags} expertise={task.requiredExpertise} />
    </div>
  );
};

const Section: FC<{ title: string; content: string }> = ({ title, content }) => (
  <div>
    <h3 className="font-semibold text-gray-700 mb-1">{title}</h3>
    <p className="text-gray-600">{content}</p>
  </div>
);

const TagSection: FC<{ tags: string[]; expertise: string[] }> = ({ tags, expertise }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map(tag => (
      <span key={tag} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-sm">
        {tag}
      </span>
    ))}
    {expertise.map(exp => (
      <span key={exp} className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-sm">
        {exp}
      </span>
    ))}
  </div>
);