import { useState, useCallback } from 'react';
import { 
  EpicTemplate,
  createEpicFromTemplate,
  validateEpic,
  validateForApproval,
  updateEpicStatus,
  addFeatureToEpic,
  updateEpicProgress,
  assessEpicHealth,
  getHighestRisks,
  calculateResourceLoad,
  identifyResourceGaps,
  generateEpicSummary,
  generateExecutiveSummary,
  generateFeaturesFromCapabilities,
  getBlockedDependencies,
  getCriticalPath,
  generateStakeholderUpdate
} from '@/types/epic.types';
import { FeatureTemplate } from '@/types/feature.types';

export const useEpic = () => {
  const [epics, setEpics] = useState<EpicTemplate[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const createEpic = useCallback((
    template: Partial<EpicTemplate>,
    overrides: Partial<EpicTemplate> = {}
  ) => {
    const newEpic = createEpicFromTemplate(template, overrides);
    const validationErrors = validateEpic(newEpic);
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return null;
    }
    
    setEpics(prev => [...prev, newEpic]);
    setErrors([]);
    return newEpic;
  }, []);

  const validateEpicForApproval = useCallback((epic: EpicTemplate) => {
    const validationErrors = validateForApproval(epic);
    setErrors(validationErrors);
    return validationErrors.length === 0;
  }, []);

  const changeEpicStatus = useCallback((
    epicId: string,
    newStatus: EpicTemplate['metadata']['status'],
    changedBy: string,
    reason?: string
  ) => {
    setEpics(prev => prev.map(epic => 
      epic.metadata.id === epicId
        ? updateEpicStatus(epic, newStatus, changedBy, reason)
        : epic
    ));
  }, []);

  const addFeatureToEpicById = useCallback((
    epicId: string,
    featureId: string,
    feature: FeatureTemplate
  ) => {
    setEpics(prev => prev.map(epic => 
      epic.metadata.id === epicId
        ? addFeatureToEpic(epic, featureId, feature)
        : epic
    ));
  }, []);

  const updateEpicProgressById = useCallback((epicId: string) => {
    setEpics(prev => prev.map(epic => 
      epic.metadata.id === epicId
        ? updateEpicProgress(epic)
        : epic
    ));
  }, []);

  const getEpicHealth = useCallback((epic: EpicTemplate) => {
    return assessEpicHealth(epic);
  }, []);

  const getTopRisks = useCallback((epic: EpicTemplate, limit?: number) => {
    return getHighestRisks(epic, limit);
  }, []);

  const getResourceUtilization = useCallback((epic: EpicTemplate) => {
    return {
      totalLoad: calculateResourceLoad(epic.resources.resourceRequirements),
      gaps: identifyResourceGaps(epic),
      budget: {
        allocated: epic.resources.budget.totalBudget,
        spent: epic.resources.budget.spent || 0,
        remaining: epic.resources.budget.remaining || epic.resources.budget.totalBudget
      }
    };
  }, []);

  const generateReports = useCallback((epic: EpicTemplate) => {
    return {
      summary: generateEpicSummary(epic),
      executive: generateExecutiveSummary(epic),
      stakeholder: (audience: string) => generateStakeholderUpdate(epic, audience)
    };
  }, []);

  const generateFeatures = useCallback((epic: EpicTemplate): Partial<FeatureTemplate>[] => {
    return generateFeaturesFromCapabilities(epic);
  }, []);

  const getDependencyStatus = useCallback((epic: EpicTemplate) => {
    return {
      blocked: getBlockedDependencies(epic),
      criticalPath: getCriticalPath(epic),
      totalDependencies: epic.riskManagement.dependencies.length
    };
  }, []);

  return {
    epics,
    errors,
    createEpic,
    validateEpicForApproval,
    changeEpicStatus,
    addFeatureToEpicById,
    updateEpicProgressById,
    getEpicHealth,
    getTopRisks,
    getResourceUtilization,
    generateReports,
    generateFeatures,
    getDependencyStatus
  };
};