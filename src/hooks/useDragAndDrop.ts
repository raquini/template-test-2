import { useState, useCallback } from 'react';

export interface DragAndDropOptions<T = any> {
  onDrop: (item: T, targetId: string) => void;
  onDragStart?: (item: T) => void;
  onDragEnd?: () => void;
}

export interface DragAndDropHandlers<T = any> {
  isDragging: boolean;
  draggedItem: T | null;
  handleDragStart: (e: React.DragEvent, item: T) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleDragEnd: (e: React.DragEvent) => void;
  handleDragEnter: (e: React.DragEvent) => void;
  handleDragLeave: (e: React.DragEvent) => void;
}

export function useDragAndDrop<T = any>(
  options: DragAndDropOptions<T>
): DragAndDropHandlers<T> {
  const [isDragging, setIsDragging] = useState(false);
  const [draggedItem, setDraggedItem] = useState<T | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, item: T) => {
    setIsDragging(true);
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/json', JSON.stringify(item));
    
    const target = e.currentTarget as HTMLElement;
    target.style.opacity = '0.5';
    
    options.onDragStart?.(item);
  }, [options]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const target = e.currentTarget as HTMLElement;
    target.classList.remove('drag-over');
    
    try {
      const data = e.dataTransfer.getData('application/json');
      const item = JSON.parse(data) as T;
      const targetId = target.dataset.columnId || '';
      
      if (item && targetId) {
        options.onDrop(item, targetId);
      }
    } catch (error) {
      console.error('Failed to parse drag data:', error);
    }
  }, [options]);

  const handleDragEnd = useCallback((e: React.DragEvent) => {
    setIsDragging(false);
    setDraggedItem(null);
    
    const target = e.currentTarget as HTMLElement;
    target.style.opacity = '1';
    
    options.onDragEnd?.();
  }, [options]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLElement;
    target.classList.add('drag-over');
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    const target = e.currentTarget as HTMLElement;
    target.classList.remove('drag-over');
  }, []);

  return {
    isDragging,
    draggedItem,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    handleDragEnter,
    handleDragLeave
  };
}