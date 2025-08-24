import { FC } from 'react';

interface MetadataSectionProps {
  task: any;
}

export const MetadataSection: FC<MetadataSectionProps> = ({ task }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <span className="text-sm text-gray-500">Task ID</span>
      <p className="font-medium">{task.taskId}</p>
    </div>
    <div>
      <span className="text-sm text-gray-500">Version</span>
      <p className="font-medium">{task.version || 'N/A'}</p>
    </div>
    <div>
      <span className="text-sm text-gray-500">Created By</span>
      <p className="font-medium">{task.createdBy}</p>
    </div>
    <div>
      <span className="text-sm text-gray-500">Created At</span>
      <p className="font-medium">
        {new Date(task.createdAt).toLocaleString()}
      </p>
    </div>
    <div>
      <span className="text-sm text-gray-500">Priority</span>
      <p className="font-medium capitalize">{task.priority}</p>
    </div>
    <div>
      <span className="text-sm text-gray-500">Estimated Time</span>
      <p className="font-medium">{task.estimatedMinutes} minutes</p>
    </div>
  </div>
);