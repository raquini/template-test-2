import { Id } from "../../../convex/_generated/dataModel";

export interface BoardProps {
  boardId: Id<"boards">;
  onTaskClick?: (taskId: Id<"tasks">) => void;
  onColumnDrop?: (taskId: Id<"tasks">, column: ColumnType) => void;
}

export type ColumnType = 
  | "new_task"
  | "ready_for_development"
  | "in_development"
  | "developed"
  | "human_approved"
  | "done";

export interface ColumnConfig {
  key: ColumnType;
  title: string;
  color: string;
  description: string;
}

export interface TaskCardData {
  _id: Id<"tasks">;
  title: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  complexity: 'low' | 'medium' | 'high';
  estimatedHours: number;
  tags: string[];
  assignee?: string;
}

export interface ColumnProps {
  column: ColumnConfig;
  tasks: TaskCardData[];
  onTaskClick?: (taskId: Id<"tasks">) => void;
  onTaskDrop?: (taskId: Id<"tasks">, toColumn: string) => void;
  isLoading?: boolean;
}