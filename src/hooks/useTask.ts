import { useState, useCallback } from 'react';
import { 
  AIExecutableTask, 
  MVPTask
} from '@/types/ai-task.types';

// Stub implementations until proper ones are available
const createTaskFromTemplate = (
  template: Partial<AIExecutableTask>,
  overrides: Partial<AIExecutableTask> = {}
): AIExecutableTask => {
  return { ...template, ...overrides } as AIExecutableTask;
};

const validateAITask = (task: AIExecutableTask): string[] => {
  const errors: string[] = [];
  if (!task.metadata?.id) errors.push('Task ID is required');
  if (!task.metadata?.title) errors.push('Task title is required');
  return errors;
};

const validateMVPTask = (task: Partial<MVPTask>): string[] => {
  const errors: string[] = [];
  if (!task.id) errors.push('Task ID is required');
  if (!task.title) errors.push('Task title is required');
  return errors;
};

export const useTask = () => {
  const [tasks, setTasks] = useState<AIExecutableTask[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const createTask = useCallback((
    template: Partial<AIExecutableTask>,
    overrides: Partial<AIExecutableTask> = {}
  ) => {
    const newTask = createTaskFromTemplate(template, overrides);
    const validationErrors = validateAITask(newTask);
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return null;
    }
    
    setTasks(prev => [...prev, newTask]);
    setErrors([]);
    return newTask;
  }, []);

  const validateMVP = useCallback((task: Partial<MVPTask>) => {
    const validationErrors = validateMVPTask(task);
    setErrors(validationErrors);
    return validationErrors.length === 0;
  }, []);

  return {
    tasks,
    errors,
    createTask,
    validateMVP
  };
};