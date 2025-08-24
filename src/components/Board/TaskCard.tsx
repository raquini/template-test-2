import { FC } from 'react';
import { Id } from '../../../convex/_generated/dataModel';
import { PRIORITY_COLORS } from './constants';

const Card = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div 
    className={`bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm ${className}`}
    {...props}
  />
);

const Badge = ({ 
  className, 
  variant = 'default',
  ...props 
}: React.ComponentProps<'span'> & { variant?: string }) => {
  const variantClasses = {
    default: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    destructive: 'bg-destructive text-white',
    outline: 'text-foreground'
  };
  
  return (
    <span 
      className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium ${variantClasses[variant as keyof typeof variantClasses] || variantClasses.outline} ${className}`}
      {...props}
    />
  );
};

interface TaskCardProps {
  taskId: Id<"tasks">;
  title: string;
  priority: string;
  estimatedHours: number;
  tags: string[];
  assignee?: string;
  column: string;
  onClick?: (taskId: Id<"tasks">) => void;
  onDragStart?: (taskId: Id<"tasks">) => void;
  onDragEnd?: () => void;
}

export const TaskCard: FC<TaskCardProps> = ({
  taskId,
  title,
  priority,
  estimatedHours,
  tags,
  assignee,
  column,
  onClick,
  onDragStart,
  onDragEnd
}) => {
  const borderColor = PRIORITY_COLORS.border[priority as keyof typeof PRIORITY_COLORS.border] 
    || PRIORITY_COLORS.border.default;
  
  const getBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/json', JSON.stringify({
      taskId,
      fromColumn: column
    }));
    const target = e.currentTarget as HTMLElement;
    target.style.opacity = '0.5';
    onDragStart?.(taskId);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    const target = e.currentTarget as HTMLElement;
    target.style.opacity = '1';
    onDragEnd?.();
  };

  return (
    <Card
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onClick?.(taskId)}
      className={`
        p-3 cursor-pointer hover:shadow-md transition-shadow
        border-l-4 ${borderColor}
      `}
      role="button"
      tabIndex={0}
      aria-label={`Task: ${title}`}
    >
      <h4 className="font-medium text-sm text-gray-900 mb-1">{title}</h4>
      
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2">
          <Badge variant={getBadgeVariant(priority)}>
            {priority}
          </Badge>
          <span className="text-xs text-gray-500">{estimatedHours}h</span>
        </div>
        {assignee && <span className="text-xs text-gray-600">{assignee}</span>}
      </div>
      
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {tags.slice(0, 3).map(tag => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {tags.length > 3 && (
            <span className="text-xs text-gray-400">+{tags.length - 3}</span>
          )}
        </div>
      )}
    </Card>
  );
};