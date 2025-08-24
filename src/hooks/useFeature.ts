import { useState, useCallback } from 'react';
import { 
  FeatureTemplate,
  createFeatureFromTemplate,
  validateFeature,
  validateForExecution,
  updateFeatureStatus,
  addChildTask,
  updateProgress,
  generateTasksFromRequirements
} from '@/types/feature.types';
import { AIExecutableTask } from '@/types/ai-task.types';

export const useFeature = () => {
  const [features, setFeatures] = useState<FeatureTemplate[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const createFeature = useCallback((
    template: Partial<FeatureTemplate>,
    overrides: Partial<FeatureTemplate> = {}
  ) => {
    const newFeature = createFeatureFromTemplate(template, overrides);
    const validationErrors = validateFeature(newFeature);
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return null;
    }
    
    setFeatures(prev => [...prev, newFeature]);
    setErrors([]);
    return newFeature;
  }, []);

  const validateFeatureForExecution = useCallback((feature: FeatureTemplate) => {
    const validationErrors = validateForExecution(feature);
    setErrors(validationErrors);
    return validationErrors.length === 0;
  }, []);

  const changeFeatureStatus = useCallback((
    featureId: string,
    newStatus: FeatureTemplate['metadata']['status'],
    changedBy: string,
    reason?: string
  ) => {
    setFeatures(prev => prev.map(feature => 
      feature.metadata.id === featureId
        ? updateFeatureStatus(feature, newStatus, changedBy, reason)
        : feature
    ));
  }, []);

  const addTaskToFeature = useCallback((
    featureId: string,
    taskId: string,
    task: AIExecutableTask
  ) => {
    setFeatures(prev => prev.map(feature => 
      feature.metadata.id === featureId
        ? addChildTask(feature, taskId, task)
        : feature
    ));
  }, []);

  const updateFeatureProgress = useCallback((featureId: string) => {
    setFeatures(prev => prev.map(feature => 
      feature.metadata.id === featureId
        ? updateProgress(feature)
        : feature
    ));
  }, []);

  const generateTasks = useCallback((feature: FeatureTemplate): Partial<AIExecutableTask>[] => {
    return generateTasksFromRequirements(feature);
  }, []);

  return {
    features,
    errors,
    createFeature,
    validateFeatureForExecution,
    changeFeatureStatus,
    addTaskToFeature,
    updateFeatureProgress,
    generateTasks
  };
};