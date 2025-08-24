import { FC } from 'react';
import { AIExecutableTask, Priority, TaskColumn } from '@/types/ai-task.types';
import { FormInput } from './FormInput';
import { FormSelect } from './FormSelect';

interface TaskFormMetadataProps {
  metadata: Partial<AIExecutableTask['metadata']>;
  onChange: (metadata: Partial<AIExecutableTask['metadata']>) => void;
  errors: Record<string, string>;
}

export const TaskFormMetadata: FC<TaskFormMetadataProps> = ({ metadata, onChange, errors }) => {
  const priorities: Priority[] = ['critical', 'high', 'medium', 'low'];
  const columns: TaskColumn[] = ['new_task', 'ready_for_development', 'in_development', 'developed', 'human_approved', 'done'];
  
  const handleChange = (field: keyof AIExecutableTask['metadata'], value: string) => {
    onChange({ ...metadata, [field]: value });
  };
  
  return (
    <div className="space-y-4">
      <FormInput
        label="Task Title *"
        value={metadata.title || ''}
        onChange={(value) => handleChange('title', value)}
        placeholder="Enter task title"
        error={errors.title}
      />
      
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          label="Priority *"
          value={metadata.priority || 'medium'}
          onChange={(value) => handleChange('priority', value)}
          options={priorities.map(p => ({ value: p, label: p }))}
        />
        <FormSelect
          label="Column *"
          value={metadata.column || 'new_task'}
          onChange={(value) => handleChange('column', value)}
          options={columns.map(c => ({ value: c, label: c.replace(/_/g, ' ') }))}
        />
      </div>
    </div>
  );
};