import { FC, useRef, useState } from 'react';
import { TaskDisplayProps } from './types';
import { TaskProgressBar } from './TaskProgressBar';
import { TaskMetricsDisplay } from './TaskMetricsDisplay';
import { TaskFooter } from './TaskFooter';
import { TaskContextMenu } from './TaskContextMenu';
import { calculateProgress } from './utils';
import { Card, CardContent, Badge } from "../../lib/ui-lib";

export const TaskDisplay: FC<TaskDisplayProps> = ({ 
  task, 
  onClick,
  isCompact = false 
}) => {
  const isDragging = useRef(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const progress = calculateProgress(task);
  
  const priorityColors = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500'
  };
  
  const priorityColor = priorityColors[task.priority] || priorityColors.medium;

  const handleDragStart = (e: React.DragEvent) => {
    isDragging.current = true;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/json', JSON.stringify({
      taskId: task._id,
      fromColumn: task.column
    }));
    const target = e.currentTarget as HTMLElement;
    target.style.opacity = '0.5';
  };

  const handleDragEnd = (e: React.DragEvent) => {
    isDragging.current = false;
    const target = e.currentTarget as HTMLElement;
    target.style.opacity = '1';
  };

  const handleClick = () => {
    if (!isDragging.current && onClick) {
      onClick(task._id);
    }
  };
  
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  return (
    <>
    <Card 
      className="cursor-move hover:shadow-md transition-shadow"
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      role="button"
      tabIndex={0}
    >
      <CardContent className="p-4">
      <div className="flex items-start justify-between mb-1">
        <div className="flex items-start gap-2 flex-1">
          <span className="text-muted-foreground cursor-move mt-0.5" title="Drag to move">⋮⋮</span>
          <h4 className="font-semibold text-base flex-1">
            {task.title}
          </h4>
        </div>
        <div className={`w-6 h-6 rounded-full ${priorityColor} ml-2`} />
      </div>

      <span className="text-xs text-muted-foreground font-mono mb-2 block">{task.taskId}</span>

      {!isCompact && task.userStory && (
        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
          {task.userStory}
        </p>
      )}

      {!isCompact && (
        <div className="space-y-2 mb-2">
          <TaskProgressBar progress={progress} />
          <TaskMetricsDisplay 
            implementationSteps={task.implementationSteps}
            acceptanceCriteria={task.acceptanceCriteria}
            testSpecs={task.testSpecs}
          />
        </div>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.tags.slice(0, 3).map((tag: string, index: number) => {
            const tagVariants: Array<'default' | 'secondary' | 'outline'> = [
              'secondary',
              'outline',
              'default'
            ];
            const variant = tagVariants[index % tagVariants.length];
            return (
              <Badge 
                key={tag}
                variant={variant}
                className="text-xs"
              >
                {tag}
              </Badge>
            );
          })}
          {task.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">+{task.tags.length - 3}</Badge>
          )}
        </div>
      )}

      <TaskFooter 
        actualMinutes={task.actualMinutes}
        startedAt={task.startedAt}
        completedAt={task.completedAt}
        assignedTo={task.assignedTo}
      />
      </CardContent>
    </Card>
    
    {contextMenu && (
      <TaskContextMenu
        taskId={task._id}
        taskName={task.title}
        position={contextMenu}
        onClose={() => setContextMenu(null)}
      />
    )}
    </>
  );
};