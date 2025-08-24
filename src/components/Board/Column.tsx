import { FC } from 'react';
import { ColumnProps } from './types';
import { ColumnHeader } from './ColumnHeader';
import { ColumnEmpty } from './ColumnEmpty';
import { TaskDisplay } from '../TaskDisplay';
import { Card, CardContent, ScrollArea } from "../../lib/ui-lib";

export const Column: FC<ColumnProps> = ({
  column,
  tasks,
  onTaskClick,
  onTaskDrop,
  isLoading = false
}) => {
  const taskCount = tasks.length;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLElement;
    target.classList.add('drag-over');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    const target = e.currentTarget as HTMLElement;
    target.classList.remove('drag-over');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const target = e.currentTarget as HTMLElement;
    target.classList.remove('drag-over');
    
    try {
      const data = e.dataTransfer.getData('application/json');
      const item = JSON.parse(data);
      
      if (item.taskId && item.fromColumn !== column.key && onTaskDrop) {
        onTaskDrop(item.taskId, column.key);
      }
    } catch (error) {
      console.error('Failed to parse drag data:', error);
    }
  };

  return (
    <Card className="flex flex-col h-full min-h-0 shadow-sm">
      <ColumnHeader 
        title={column.title} 
        color={column.color} 
        taskCount={taskCount} 
      />
      
      <CardContent className="flex-1 p-0 overflow-hidden">
        <div 
          className="h-full bg-gray-50 transition-colors overflow-y-auto"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          data-column-id={column.key}
        >
          <div className="p-2 space-y-2 min-h-full">
            {isLoading || tasks.length === 0 ? (
              <ColumnEmpty 
                description={column.description} 
                isLoading={isLoading} 
              />
            ) : (
              tasks.map(task => (
                <TaskDisplay
                  key={task._id}
                  task={{...task, column: column.key}}
                  onClick={onTaskClick}
                  isCompact={false}
                />
              ))
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};