import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useColumnState } from './useColumnState';
import { useQuery, useMutation } from 'convex/react';

vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(),
}));

const mockColumnDefinitions = [
  {
    id: 'new_task',
    name: 'New Task',
    allowedTransitions: ['ready_for_development'],
  },
  {
    id: 'ready_for_development',
    name: 'Ready for Development',
    allowedTransitions: ['new_task', 'in_development'],
  },
  {
    id: 'in_development',
    name: 'In Development',
    allowedTransitions: ['ready_for_development', 'developed'],
  },
];

const mockStatistics = [
  {
    columnId: 'new_task',
    columnName: 'New Task',
    taskCount: 5,
    totalEstimatedMinutes: 300,
    totalActualMinutes: 0,
    priorityCounts: { critical: 1, high: 2, medium: 2, low: 0 },
  },
];

describe('useColumnState', () => {
  const mockMoveTask = vi.fn();
  const mockBulkMoveTasks = vi.fn();
  
  beforeEach(() => {
    vi.clearAllMocks();
    mockMoveTask.mockReset();
    mockBulkMoveTasks.mockReset();
    
    (useQuery as any).mockImplementation((_api: any, args: any) => {
      // Return based on args to distinguish between queries
      if (args && args.boardId) {
        return mockStatistics;
      }
      // Default to column definitions for no args
      return mockColumnDefinitions;
    });
    
    let mutationCallCount = 0;
    (useMutation as any).mockImplementation(() => {
      mutationCallCount++;
      // First mutation is moveTaskToColumn, second is bulkMoveTasksToColumn
      if (mutationCallCount % 2 === 1) {
        return mockMoveTask;
      }
      return mockBulkMoveTasks;
    });
  });

  it('should return column definitions', () => {
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    expect(result.current.columnDefinitions).toEqual(mockColumnDefinitions);
  });

  it('should validate transitions correctly', () => {
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    expect(result.current.isValidTransition('new_task', 'ready_for_development')).toBe(true);
    expect(result.current.isValidTransition('new_task', 'in_development')).toBe(false);
    expect(result.current.isValidTransition('invalid', 'ready_for_development')).toBe(false);
  });

  it('should move task and update state', async () => {
    mockMoveTask.mockResolvedValue({
      taskId: 'task123',
      movedFrom: 'new_task',
      movedTo: 'ready_for_development',
    });
    
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    await act(async () => {
      await result.current.moveTask('task123' as any, 'ready_for_development');
    });
    
    expect(mockMoveTask).toHaveBeenCalledWith({
      taskId: 'task123',
      targetColumn: 'ready_for_development',
    });
    expect(result.current.moveError).toBeNull();
  });

  it('should handle move task error', async () => {
    const errorMessage = 'Invalid transition';
    mockMoveTask.mockRejectedValue(new Error(errorMessage));
    
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    await act(async () => {
      try {
        await result.current.moveTask('task123' as any, 'invalid_column');
      } catch (error) {
        // Expected error
      }
    });
    
    await waitFor(() => {
      expect(result.current.moveError).toBe(errorMessage);
    });
  });

  it('should bulk move tasks', async () => {
    mockBulkMoveTasks.mockResolvedValue({
      movedCount: 2,
      failedCount: 0,
      movedTasks: [],
      failedTasks: [],
    });
    
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    await act(async () => {
      await result.current.bulkMoveTasks(
        ['task1', 'task2'] as any[],
        'ready_for_development'
      );
    });
    
    expect(mockBulkMoveTasks).toHaveBeenCalledWith({
      taskIds: ['task1', 'task2'],
      targetColumn: 'ready_for_development',
    });
  });

  it('should handle partial bulk move failure', async () => {
    mockBulkMoveTasks.mockResolvedValue({
      movedCount: 1,
      failedCount: 1,
      movedTasks: [],
      failedTasks: [{ taskId: 'task2', reason: 'Invalid transition' }],
    });
    
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    await act(async () => {
      await result.current.bulkMoveTasks(
        ['task1', 'task2'] as any[],
        'ready_for_development'
      );
    });
    
    expect(result.current.moveError).toBe('Failed to move 1 tasks');
  });

  it('should return column statistics', () => {
    const { result } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    expect(result.current.columnStatistics).toEqual(mockStatistics);
  });

  it('should set isMoving state during operations', async () => {
    let resolveMove: any;
    mockMoveTask.mockImplementation(() => 
      new Promise(resolve => {
        resolveMove = resolve;
      })
    );
    
    const { result, rerender } = renderHook(() => 
      useColumnState('board123' as any)
    );
    
    expect(result.current.isMoving).toBe(false);
    
    // Start the move operation without awaiting
    let movePromise: Promise<void>;
    act(() => {
      movePromise = result.current.moveTask('task123' as any, 'ready_for_development');
    });
    
    // Force a re-render to see the state change
    rerender();
    expect(result.current.isMoving).toBe(true);
    
    // Resolve the promise
    act(() => {
      resolveMove({ success: true });
    });
    
    await act(async () => {
      await movePromise!;
    });
    
    expect(result.current.isMoving).toBe(false);
  });
});