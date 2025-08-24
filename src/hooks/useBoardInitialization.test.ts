import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useBoardInitialization } from './useBoardInitialization';
import { useQuery, useMutation } from 'convex/react';

vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(),
}));

describe('useBoardInitialization', () => {
  const mockBoardId = 'board123' as any;
  const mockBoard = {
    _id: mockBoardId,
    name: 'Automated Kanban MVP',
    description: 'Self-hosted development board',
    createdAt: Date.now(),
    isActive: true
  };
  
  const mockCreateBoard = vi.fn();
  
  beforeEach(() => {
    vi.clearAllMocks();
    (useMutation as any).mockReturnValue(mockCreateBoard);
  });
  
  it('should create board only once when no boards exist', async () => {
    (useQuery as any).mockReturnValue([]);
    mockCreateBoard.mockResolvedValue(mockBoardId);
    
    const { result, rerender } = renderHook(() => useBoardInitialization());
    
    await waitFor(() => {
      expect(mockCreateBoard).toHaveBeenCalledTimes(1);
    });
    
    expect(mockCreateBoard).toHaveBeenCalledWith({
      name: 'Automated Kanban MVP',
      description: 'Self-hosted development board for the Automated Kanban project'
    });
    
    rerender();
    rerender();
    
    expect(mockCreateBoard).toHaveBeenCalledTimes(1);
    
    await waitFor(() => {
      expect(result.current.boardId).toBe(mockBoardId);
    });
  });
  
  it('should use existing board when available', async () => {
    (useQuery as any).mockReturnValue([mockBoard]);
    
    const { result } = renderHook(() => useBoardInitialization());
    
    await waitFor(() => {
      expect(result.current.boardId).toBe(mockBoardId);
    });
    
    expect(mockCreateBoard).not.toHaveBeenCalled();
    expect(result.current.isInitializing).toBe(false);
    expect(result.current.error).toBeNull();
  });
  
  it('should handle board creation errors gracefully', async () => {
    (useQuery as any).mockReturnValue([]);
    const errorMessage = 'Failed to create board';
    mockCreateBoard.mockRejectedValue(new Error(errorMessage));
    
    const { result } = renderHook(() => useBoardInitialization());
    
    await waitFor(() => {
      expect(result.current.error).toBe(errorMessage);
    });
    
    expect(result.current.boardId).toBeNull();
    expect(result.current.isInitializing).toBe(false);
  });
  
  it('should not initialize when boards query is loading', () => {
    (useQuery as any).mockReturnValue(undefined);
    
    const { result } = renderHook(() => useBoardInitialization());
    
    expect(mockCreateBoard).not.toHaveBeenCalled();
    expect(result.current.boardId).toBeNull();
    expect(result.current.isInitializing).toBe(false);
  });
  
  it('should handle race conditions with multiple renders', async () => {
    (useQuery as any).mockReturnValue([]);
    
    let resolveCreateBoard: (value: any) => void;
    const createBoardPromise = new Promise((resolve) => {
      resolveCreateBoard = resolve;
    });
    mockCreateBoard.mockReturnValue(createBoardPromise);
    
    const { rerender } = renderHook(() => useBoardInitialization());
    
    rerender();
    rerender();
    rerender();
    
    await waitFor(() => {
      expect(mockCreateBoard).toHaveBeenCalledTimes(1);
    });
    
    resolveCreateBoard!(mockBoardId);
    
    await waitFor(() => {
      expect(mockCreateBoard).toHaveBeenCalledTimes(1);
    });
  });
  
  it('should set isInitializing flag during board creation', async () => {
    (useQuery as any).mockReturnValue([]);
    
    let resolveCreateBoard: (value: any) => void;
    const createBoardPromise = new Promise((resolve) => {
      resolveCreateBoard = resolve;
    });
    mockCreateBoard.mockReturnValue(createBoardPromise);
    
    const { result } = renderHook(() => useBoardInitialization());
    
    await waitFor(() => {
      expect(result.current.isInitializing).toBe(true);
    });
    
    resolveCreateBoard!(mockBoardId);
    
    await waitFor(() => {
      expect(result.current.isInitializing).toBe(false);
      expect(result.current.boardId).toBe(mockBoardId);
    });
  });
});