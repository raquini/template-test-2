import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDragAndDrop } from '../useDragAndDrop';

describe('useDragAndDrop', () => {
  let mockOnDrop: ReturnType<typeof vi.fn>;
  let mockOnDragStart: ReturnType<typeof vi.fn>;
  let mockOnDragEnd: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockOnDrop = vi.fn();
    mockOnDragStart = vi.fn();
    mockOnDragEnd = vi.fn();
  });

  it('should initialize with no dragging item', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ onDrop: mockOnDrop })
    );

    expect(result.current.isDragging).toBe(false);
    expect(result.current.draggedItem).toBeNull();
  });

  it('should handle drag start', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ 
        onDrop: mockOnDrop,
        onDragStart: mockOnDragStart 
      })
    );

    const mockEvent = {
      dataTransfer: {
        effectAllowed: '',
        setData: vi.fn()
      },
      currentTarget: {
        style: { opacity: '1' }
      }
    } as unknown as React.DragEvent;

    const testItem = { id: 'task1', data: 'test' };

    act(() => {
      result.current.handleDragStart(mockEvent, testItem);
    });

    expect(result.current.isDragging).toBe(true);
    expect(result.current.draggedItem).toEqual(testItem);
    expect(mockEvent.dataTransfer.effectAllowed).toBe('move');
    expect(mockEvent.dataTransfer.setData).toHaveBeenCalledWith(
      'application/json',
      JSON.stringify(testItem)
    );
    expect(mockOnDragStart).toHaveBeenCalledWith(testItem);
  });

  it('should handle drag over to allow drop', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ onDrop: mockOnDrop })
    );

    const mockEvent = {
      preventDefault: vi.fn(),
      dataTransfer: {
        dropEffect: ''
      }
    } as unknown as React.DragEvent;

    act(() => {
      result.current.handleDragOver(mockEvent);
    });

    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockEvent.dataTransfer.dropEffect).toBe('move');
  });

  it('should handle drop with valid data', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ onDrop: mockOnDrop })
    );

    const testItem = { id: 'task1', column: 'todo' };
    const mockEvent = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      dataTransfer: {
        getData: vi.fn().mockReturnValue(JSON.stringify(testItem))
      },
      currentTarget: {
        dataset: { columnId: 'in_progress' },
        classList: {
          remove: vi.fn()
        }
      }
    } as unknown as React.DragEvent;

    act(() => {
      result.current.handleDrop(mockEvent);
    });

    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockEvent.stopPropagation).toHaveBeenCalled();
    expect(mockOnDrop).toHaveBeenCalledWith(testItem, 'in_progress');
  });

  it('should handle drag end', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ 
        onDrop: mockOnDrop,
        onDragEnd: mockOnDragEnd 
      })
    );

    const mockStartEvent = {
      dataTransfer: {
        effectAllowed: '',
        setData: vi.fn()
      },
      currentTarget: {
        style: { opacity: '1' }
      }
    } as unknown as React.DragEvent;

    const mockEndEvent = {
      currentTarget: {
        style: { opacity: '0.5' }
      }
    } as unknown as React.DragEvent;

    const testItem = { id: 'task1', data: 'test' };

    act(() => {
      result.current.handleDragStart(mockStartEvent, testItem);
    });

    expect(result.current.isDragging).toBe(true);

    act(() => {
      result.current.handleDragEnd(mockEndEvent);
    });

    expect(result.current.isDragging).toBe(false);
    expect(result.current.draggedItem).toBeNull();
    expect(mockEndEvent.currentTarget.style.opacity).toBe('1');
    expect(mockOnDragEnd).toHaveBeenCalled();
  });

  it('should handle drag enter for drop zone feedback', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ onDrop: mockOnDrop })
    );

    const mockEvent = {
      preventDefault: vi.fn(),
      currentTarget: {
        classList: {
          add: vi.fn()
        }
      }
    } as unknown as React.DragEvent;

    act(() => {
      result.current.handleDragEnter(mockEvent);
    });

    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockEvent.currentTarget.classList.add).toHaveBeenCalledWith('drag-over');
  });

  it('should handle drag leave for drop zone feedback', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ onDrop: mockOnDrop })
    );

    const mockEvent = {
      currentTarget: {
        classList: {
          remove: vi.fn()
        }
      }
    } as unknown as React.DragEvent;

    act(() => {
      result.current.handleDragLeave(mockEvent);
    });

    expect(mockEvent.currentTarget.classList.remove).toHaveBeenCalledWith('drag-over');
  });

  it('should handle invalid drop data gracefully', () => {
    const { result } = renderHook(() => 
      useDragAndDrop({ onDrop: mockOnDrop })
    );

    const mockEvent = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      dataTransfer: {
        getData: vi.fn().mockReturnValue('invalid json')
      },
      currentTarget: {
        classList: {
          remove: vi.fn()
        },
        dataset: {}
      }
    } as unknown as React.DragEvent;

    act(() => {
      result.current.handleDrop(mockEvent);
    });

    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockOnDrop).not.toHaveBeenCalled();
  });
});