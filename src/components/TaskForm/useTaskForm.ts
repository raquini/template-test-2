import { useState } from 'react';
import { TaskFormProps, TaskFormSection } from './types';
import { validateAIExecutableTask, createDefaultTask } from '@/utils/task-validation';
import { AIExecutableTask } from '@/types/ai-task.types';

export const useTaskForm = ({ 
  initialTask, 
  onSubmit 
}: TaskFormProps) => {
  const [task, setTask] = useState<Partial<AIExecutableTask>>(
    initialTask || createDefaultTask('board1', 'user')
  );
  const [activeSection, setActiveSection] = useState<TaskFormSection>('metadata');
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const handleSubmit = () => {
    const validation = validateAIExecutableTask(task as AIExecutableTask);
    if (!validation.isValid) {
      const errorMap: Record<string, string> = {};
      validation.errors.forEach(err => {
        errorMap[err.field] = err.message;
      });
      setErrors(errorMap);
      return;
    }
    onSubmit(task as AIExecutableTask);
  };
  
  const handleMetadataChange = (metadata: Partial<AIExecutableTask['metadata']>) => {
    setTask(prev => ({ 
      ...prev, 
      metadata: { ...prev.metadata, ...metadata } as AIExecutableTask['metadata']
    }));
  };
  
  const handleContextChange = (context: Partial<AIExecutableTask['context']>) => {
    setTask(prev => ({ 
      ...prev, 
      context: { ...prev.context, ...context } as AIExecutableTask['context']
    }));
  };
  
  return {
    task,
    activeSection,
    errors,
    setActiveSection,
    handleSubmit,
    handleMetadataChange,
    handleContextChange
  };
};