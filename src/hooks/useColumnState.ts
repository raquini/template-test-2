import { useState, useCallback } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';

interface UseColumnStateReturn {
  columnDefinitions: any[];
  isValidTransition: (from: string, to: string) => boolean;
  moveTask: (taskId: Id<'tasks'>, targetColumn: string) => Promise<void>;
  bulkMoveTasks: (taskIds: Id<'tasks'>[], targetColumn: string) => Promise<void>;
  columnStatistics: any[];
  isMoving: boolean;
  moveError: string | null;
}

export const useColumnState = (
  boardId: Id<'boards'>
): UseColumnStateReturn => {
  const [isMoving, setIsMoving] = useState<boolean>(false);
  const [moveError, setMoveError] = useState<string | null>(null);
  
  const columnDefinitions = useQuery(api.columns.getColumnDefinitions) || [];
  const columnStatistics = useQuery(api.columns.getColumnStatistics, { boardId }) || [];
  const moveTaskMutation = useMutation(api.columns.moveTaskToColumn);
  const bulkMoveTasksMutation = useMutation(api.columns.bulkMoveTasksToColumn);
  
  const isValidTransition = useCallback((from: string, to: string): boolean => {
    const sourceColumn = columnDefinitions.find(c => c.id === from);
    if (!sourceColumn) return false;
    return sourceColumn.allowedTransitions.includes(to);
  }, [columnDefinitions]);
  
  const moveTask = useCallback(async (
    taskId: Id<'tasks'>, 
    targetColumn: string
  ): Promise<void> => {
    setIsMoving(true);
    setMoveError(null);
    
    try {
      await moveTaskMutation({
        taskId,
        targetColumn,
      });
    } catch (error) {
      setMoveError(error instanceof Error ? error.message : 'Failed to move task');
      throw error;
    } finally {
      setIsMoving(false);
    }
  }, [moveTaskMutation]);
  
  const bulkMoveTasks = useCallback(async (
    taskIds: Id<'tasks'>[], 
    targetColumn: string
  ): Promise<void> => {
    setIsMoving(true);
    setMoveError(null);
    
    try {
      const result = await bulkMoveTasksMutation({
        taskIds,
        targetColumn,
      });
      
      if (result.failedCount > 0) {
        setMoveError(`Failed to move ${result.failedCount} tasks`);
      }
    } catch (error) {
      setMoveError(error instanceof Error ? error.message : 'Failed to move tasks');
      throw error;
    } finally {
      setIsMoving(false);
    }
  }, [bulkMoveTasksMutation]);
  
  return {
    columnDefinitions,
    isValidTransition,
    moveTask,
    bulkMoveTasks,
    columnStatistics,
    isMoving,
    moveError,
  };
};