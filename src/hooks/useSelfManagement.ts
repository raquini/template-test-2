import { useState, useCallback, useEffect, useRef } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import { ProjectHealthData } from '../components/ProjectHealth/types';

interface DailyReportData {
  date: string;
  summary: {
    tasksCompleted: number;
    tasksStarted: number;
    totalActivities: number;
    uniqueContributors: number;
  };
  upcomingDeadlines: Array<{
    taskId: string;
    title: string;
    estimatedHours: number;
    priority: string;
  }>;
  recommendations: string[];
}

interface UseSelfManagementReturn {
  projectHealth: ProjectHealthData | undefined;
  dailyReport: DailyReportData | undefined;
  isAutoProgressEnabled: boolean;
  toggleAutoProgress: () => void;
  triggerAutoProgress: () => Promise<void>;
  optimizePriorities: () => Promise<void>;
  trackProgress: (taskId: Id<'tasks'>, action: string) => Promise<void>;
  isOptimizing: boolean;
  lastOptimization: number | undefined;
}

export const useSelfManagement = (
  boardId: Id<'boards'>
): UseSelfManagementReturn => {
  const [isAutoProgressEnabled, setIsAutoProgressEnabled] = useState<boolean>(false);
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [lastOptimization, setLastOptimization] = useState<number | undefined>();
  const hasInitialized = useRef<boolean>(false);
  const autoProgressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const optimizationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const projectHealth = useQuery(
    api.selfManagement.analyzeProjectHealth, 
    boardId ? { boardId } : 'skip'
  );
  const dailyReport = useQuery(
    api.selfManagement.generateDailyReport, 
    boardId ? { boardId } : 'skip'
  );
  
  const autoProgressMutation = useMutation(api.selfManagement.autoProgressTask);
  const optimizeMutation = useMutation(api.selfManagement.optimizeTaskPriorities);
  const trackProgressMutation = useMutation(api.selfManagement.trackTaskProgress);
  
  const toggleAutoProgress = useCallback((): void => {
    setIsAutoProgressEnabled(prev => !prev);
  }, []);
  
  const triggerAutoProgress = useCallback(async (): Promise<void> => {
    if (!isAutoProgressEnabled || !boardId) return;
    
    try {
      const result = await autoProgressMutation({ boardId });
    } catch (error) {
      console.error('Auto-progress failed:', error);
    }
  }, [boardId, isAutoProgressEnabled, autoProgressMutation]);
  
  const optimizePriorities = useCallback(async (): Promise<void> => {
    if (!boardId) return;
    setIsOptimizing(true);
    
    try {
      const result = await optimizeMutation({ boardId });
      setLastOptimization(Date.now());
    } catch (error) {
      console.error('Optimization failed:', error);
    } finally {
      setIsOptimizing(false);
    }
  }, [boardId, optimizeMutation]);
  
  const trackProgress = useCallback(async (
    taskId: Id<'tasks'>,
    action: string
  ): Promise<void> => {
    try {
      await trackProgressMutation({ taskId, action });
    } catch (error) {
      console.error('Failed to track progress:', error);
    }
  }, [trackProgressMutation]);
  
  // Auto-progress interval
  useEffect(() => {
    if (!isAutoProgressEnabled || !boardId) return;
    
    // Clear any existing interval
    if (autoProgressIntervalRef.current) {
      clearInterval(autoProgressIntervalRef.current);
    }
    
    const interval = setInterval(() => {
      triggerAutoProgress();
    }, 60000); // Every minute
    
    autoProgressIntervalRef.current = interval;
    
    return () => {
      if (autoProgressIntervalRef.current) {
        clearInterval(autoProgressIntervalRef.current);
        autoProgressIntervalRef.current = null;
      }
    };
  }, [isAutoProgressEnabled, boardId]); // Don't include triggerAutoProgress to avoid recreating interval
  
  // Optimization interval - only set up once
  useEffect(() => {
    if (!boardId || hasInitialized.current) return;
    
    hasInitialized.current = true;
    
    // Don't run optimization immediately, wait for the first interval
    const optimizationInterval = setInterval(() => {
      if (boardId) {
        optimizeMutation({ boardId })
          .then(result => {
            setLastOptimization(Date.now());
          })
          .catch(error => {
            console.error('Scheduled optimization failed:', error);
          });
      }
    }, 3600000); // 1 hour
    
    optimizationIntervalRef.current = optimizationInterval;
    
    return () => {
      if (optimizationIntervalRef.current) {
        clearInterval(optimizationIntervalRef.current);
        optimizationIntervalRef.current = null;
      }
      hasInitialized.current = false;
    };
  }, [boardId]); // Only depend on boardId
  
  return {
    projectHealth,
    dailyReport,
    isAutoProgressEnabled,
    toggleAutoProgress,
    triggerAutoProgress,
    optimizePriorities,
    trackProgress,
    isOptimizing,
    lastOptimization,
  };
};