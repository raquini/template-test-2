import { FC } from 'react';
import { AIExecutableTask } from '@/types/ai-task.types';
import { FormTextarea } from './FormTextarea';

interface TaskFormContextProps {
  context: Partial<AIExecutableTask['context']>;
  onChange: (context: Partial<AIExecutableTask['context']>) => void;
  errors: Record<string, string>;
}

export const TaskFormContext: FC<TaskFormContextProps> = ({ 
  context, 
  onChange, 
  errors 
}) => {
  const handleChange = (field: string, value: string) => {
    onChange({ ...context, [field]: value });
  };
  
  return (
    <div className="space-y-4">
      <FormTextarea
        label="Problem Statement *"
        value={context.problemStatement || ''}
        onChange={(value) => handleChange('problemStatement', value)}
        placeholder="Describe the problem this task solves"
        error={errors.problemStatement}
        rows={3}
      />
      <FormTextarea
        label="Business Value *"
        value={context.businessValue || ''}
        onChange={(value) => handleChange('businessValue', value)}
        placeholder="Explain the business value"
        error={errors.businessValue}
        rows={2}
      />
      <FormTextarea
        label="User Story *"
        value={context.userStory || ''}
        onChange={(value) => handleChange('userStory', value)}
        placeholder="As a... I want... So that..."
        error={errors.userStory}
        rows={2}
      />
    </div>
  );
};