import { FC } from 'react';
import { CardHeader, CardTitle, Badge } from "../../lib/ui-lib";

interface ColumnHeaderProps {
  title: string;
  color: string;
  taskCount: number;
}

export const ColumnHeader: FC<ColumnHeaderProps> = ({ title, color, taskCount }) => (
  <CardHeader className={`${color} border-b-2`}>
    <div className="flex items-center justify-between">
      <CardTitle className="text-sm">{title}</CardTitle>
      <Badge variant="secondary" className="ml-2">
        {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
      </Badge>
    </div>
  </CardHeader>
);