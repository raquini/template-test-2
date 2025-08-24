import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useRealtimeSync } from './useRealtimeSync';
import { useQuery, useMutation } from 'convex/react';

vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(),
}));

describe('useRealtimeSync', () => {
  const mockBoardId = 'board123' as any;
  const mockUserId = 'user123';
  const mockUserName = 'Test User';
  
  const mockBoardData = {
    board: { name: 'Test Board' },
    tasksByColumn: {},
    totalTasks: 10,
    lastUpdated: Date.now(),
  };
  
  const mockActiveUsers = [
    {
      userId: 'user123',
      userName: 'Test User',
      isActive: true,
      lastSeen: Date.now(),
    },
    {
      userId: 'user456',
      userName: 'Other User',
      isActive: true,
      lastSeen: Date.now() - 3000,
    },
  ];
  
  const mockActivities = [
    {
      action: 'move',
      taskTitle: 'Test Task',
      performedBy: 'Test User',
      timestamp: Date.now(),
    },
  ];
  
  let mockUpdatePresence: any;
  let mockRemovePresence: any;
  let mockBroadcastMove: any;
  
  beforeEach(() => {
    vi.clearAllMocks();
    
    mockUpdatePresence = vi.fn().mockResolvedValue({ success: true });
    mockRemovePresence = vi.fn().mockResolvedValue({ success: true });
    mockBroadcastMove = vi.fn().mockResolvedValue({ success: true });
    
    // Setup query mocks - use a counter to cycle through the three queries
    let queryCallCount = 0;
    (useQuery as any).mockImplementation(() => {
      queryCallCount++;
      // The hook calls queries in this order:
      // 1. subscribeToBoard -> mockBoardData
      // 2. subscribeToPresence -> mockActiveUsers  
      // 3. getRecentActivities -> mockActivities
      const index = (queryCallCount - 1) % 3;
      if (index === 0) {
        return mockBoardData;
      }
      if (index === 1) {
        return mockActiveUsers;
      }
      return mockActivities;
    });
    
    // Setup mutation mocks - always return the same functions
    let mutationCallCount = 0;
    (useMutation as any).mockImplementation(() => {
      mutationCallCount++;
      const index = (mutationCallCount - 1) % 3;
      if (index === 0) {
        return mockUpdatePresence;
      }
      if (index === 1) {
        return mockRemovePresence;
      }
      return mockBroadcastMove;
    });
    
    Object.defineProperty(navigator, 'onLine', {
      writable: true,
      value: true,
    });
  });
  
  afterEach(() => {
    vi.clearAllTimers();
  });

  it('should return board data and active users', () => {
    const { result } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    expect(result.current.boardData).toEqual(mockBoardData);
    expect(result.current.activeUsers).toEqual(mockActiveUsers);
    expect(result.current.recentActivities).toEqual(mockActivities);
  });

  it('should detect connection status', () => {
    const { result } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    expect(result.current.isConnected).toBe(true);
    
    act(() => {
      Object.defineProperty(navigator, 'onLine', { value: false });
      window.dispatchEvent(new Event('offline'));
    });
    
    expect(result.current.isConnected).toBe(false);
    
    act(() => {
      Object.defineProperty(navigator, 'onLine', { value: true });
      window.dispatchEvent(new Event('online'));
    });
    
    expect(result.current.isConnected).toBe(true);
  });

  it('should update presence on mount', async () => {
    renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    // updatePresence is called immediately on mount
    await waitFor(() => {
      expect(mockUpdatePresence).toHaveBeenCalledWith({
        boardId: mockBoardId,
        userId: mockUserId,
        userName: mockUserName,
        currentTask: undefined,
        currentColumn: undefined,
      });
    }, { timeout: 1000 });
  });

  it('should update presence periodically', async () => {
    vi.useFakeTimers();
    
    renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    // Clear initial call from mount
    mockUpdatePresence.mockClear();
    
    // Advance timers to trigger periodic update (60 seconds)
    await act(async () => {
      vi.advanceTimersByTime(60000);
    });
    
    expect(mockUpdatePresence).toHaveBeenCalled();
    
    vi.useRealTimers();
  });

  it('should broadcast task move', async () => {
    const { result } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    const taskId = 'task123' as any;
    const fromColumn = 'new_task';
    const toColumn = 'in_development';
    const position = 0;
    
    await act(async () => {
      await result.current.broadcastMove(taskId, fromColumn, toColumn, position);
    });
    
    expect(mockBroadcastMove).toHaveBeenCalledWith({
      boardId: mockBoardId,
      taskId,
      fromColumn,
      toColumn,
      newPosition: position,
      movedBy: mockUserName,
    });
  });

  it('should handle broadcast move error', async () => {
    const errorMessage = 'Network error';
    mockBroadcastMove.mockRejectedValue(new Error(errorMessage));
    
    const { result } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    await expect(
      result.current.broadcastMove('task123' as any, 'new_task', 'in_development', 0)
    ).rejects.toThrow(errorMessage);
  });

  it('should update presence with task and column', async () => {
    const { result } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    const taskId = 'task123' as any;
    const column = 'in_development';
    
    await act(async () => {
      await result.current.updatePresence(taskId, column);
    });
    
    expect(mockUpdatePresence).toHaveBeenCalledWith({
      boardId: mockBoardId,
      userId: mockUserId,
      userName: mockUserName,
      currentTask: taskId,
      currentColumn: column,
    });
  });

  it('should remove presence on unmount', () => {
    const { unmount } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    unmount();
    
    expect(mockRemovePresence).toHaveBeenCalledWith({
      boardId: mockBoardId,
      userId: mockUserId,
    });
  });

  it('should handle presence update error gracefully', async () => {
    mockUpdatePresence.mockRejectedValue(new Error('Network error'));
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    const { result } = renderHook(() => 
      useRealtimeSync(mockBoardId, mockUserId, mockUserName)
    );
    
    await act(async () => {
      await result.current.updatePresence();
    });
    
    expect(consoleSpy).toHaveBeenCalledWith(
      'Failed to update presence:',
      expect.any(Error)
    );
    
    consoleSpy.mockRestore();
  });
});