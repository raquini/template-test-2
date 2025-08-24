import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSelfManagement } from './useSelfManagement';
import { useQuery, useMutation } from 'convex/react';

vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(),
}));

describe('useSelfManagement', () => {
  const mockBoardId = 'board123' as any;
  
  const mockProjectHealth = {
    metrics: {
      totalTasks: 20,
      completedTasks: 10,
      inProgressTasks: 5,
      blockedTasks: 2,
      completionRate: 50,
      velocityScore: 85,
    },
    priorityDistribution: {
      critical: 2,
      high: 5,
      medium: 8,
      low: 5,
    },
    timeMetrics: {
      totalEstimatedHours: 100,
      totalActualHours: 80,
      averageTaskTime: 8,
    },
    health: 'good',
  };
  
  const mockDailyReport = {
    date: '2024-01-15',
    summary: {
      tasksCompleted: 3,
      tasksStarted: 2,
      totalActivities: 15,
      uniqueContributors: 4,
    },
    upcomingDeadlines: [
      {
        taskId: 'TASK-001',
        title: 'Critical Feature',
        estimatedHours: 16,
        priority: 'critical',
      },
    ],
    recommendations: [
      'Focus on completing in-progress tasks',
      'Prioritize 2 critical tasks',
    ],
  };
  
  let mockAutoProgress: any;
  let mockOptimizePriorities: any;
  let mockTrackProgress: any;
  
  beforeEach(() => {
    vi.clearAllMocks();
    
    mockAutoProgress = vi.fn().mockResolvedValue({
      message: 'Task auto-progressed',
      taskId: 'task123',
    });
    
    mockOptimizePriorities = vi.fn().mockResolvedValue({
      updated: 3,
      updates: [],
    });
    
    mockTrackProgress = vi.fn().mockResolvedValue({
      success: true,
    });
    
    // Reset counts for each test
    let queryCallCount = 0;
    let mutationCallCount = 0;
    
    (useQuery as any).mockImplementation(() => {
      queryCallCount++;
      if (queryCallCount % 2 === 1) {
        return mockProjectHealth;
      }
      return mockDailyReport;
    });
    
    (useMutation as any).mockImplementation(() => {
      mutationCallCount++;
      const index = (mutationCallCount - 1) % 3;
      if (index === 0) {
        return mockAutoProgress;
      }
      if (index === 1) {
        return mockOptimizePriorities;
      }
      return mockTrackProgress;
    });
  });

  it('should return project health data', () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    expect(result.current.projectHealth).toEqual(mockProjectHealth);
    expect(result.current.projectHealth.health).toBe('good');
    expect(result.current.projectHealth.metrics.completionRate).toBe(50);
  });

  it('should return daily report data', () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    expect(result.current.dailyReport).toEqual(mockDailyReport);
    expect(result.current.dailyReport.summary.tasksCompleted).toBe(3);
    expect(result.current.dailyReport.recommendations).toHaveLength(2);
  });

  it('should toggle auto-progress', () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    expect(result.current.isAutoProgressEnabled).toBe(false);
    
    act(() => {
      result.current.toggleAutoProgress();
    });
    
    expect(result.current.isAutoProgressEnabled).toBe(true);
    
    act(() => {
      result.current.toggleAutoProgress();
    });
    
    expect(result.current.isAutoProgressEnabled).toBe(false);
  });

  it('should trigger auto-progress when enabled', async () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    act(() => {
      result.current.toggleAutoProgress();
    });
    
    await act(async () => {
      await result.current.triggerAutoProgress();
    });
    
    expect(mockAutoProgress).toHaveBeenCalledWith({ boardId: mockBoardId });
  });

  it('should not trigger auto-progress when disabled', async () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    await act(async () => {
      await result.current.triggerAutoProgress();
    });
    
    expect(mockAutoProgress).not.toHaveBeenCalled();
  });

  it('should optimize priorities', async () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    expect(result.current.isOptimizing).toBe(false);
    
    const optimizePromise = act(async () => {
      await result.current.optimizePriorities();
    });
    
    await optimizePromise;
    
    expect(mockOptimizePriorities).toHaveBeenCalledWith({ boardId: mockBoardId });
    expect(result.current.isOptimizing).toBe(false);
    expect(result.current.lastOptimization).toBeTruthy();
  });

  it('should track task progress', async () => {
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    const taskId = 'task123' as any;
    const action = 'started';
    
    await act(async () => {
      await result.current.trackProgress(taskId, action);
    });
    
    expect(mockTrackProgress).toHaveBeenCalledWith({
      taskId,
      action,
    });
  });

  it('should handle auto-progress error gracefully', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockAutoProgress.mockRejectedValue(new Error('Network error'));
    
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    act(() => {
      result.current.toggleAutoProgress();
    });
    
    await act(async () => {
      await result.current.triggerAutoProgress();
    });
    
    expect(consoleSpy).toHaveBeenCalledWith(
      'Auto-progress failed:',
      expect.any(Error)
    );
    
    consoleSpy.mockRestore();
  });

  it('should handle optimization error gracefully', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockOptimizePriorities.mockRejectedValue(new Error('Optimization failed'));
    
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    await act(async () => {
      await result.current.optimizePriorities();
    });
    
    expect(consoleSpy).toHaveBeenCalledWith(
      'Optimization failed:',
      expect.any(Error)
    );
    expect(result.current.isOptimizing).toBe(false);
    
    consoleSpy.mockRestore();
  });

  it('should handle track progress error gracefully', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockTrackProgress.mockRejectedValue(new Error('Tracking failed'));
    
    const { result } = renderHook(() => 
      useSelfManagement(mockBoardId)
    );
    
    await act(async () => {
      await result.current.trackProgress('task123' as any, 'action');
    });
    
    expect(consoleSpy).toHaveBeenCalledWith(
      'Failed to track progress:',
      expect.any(Error)
    );
    
    consoleSpy.mockRestore();
  });
});