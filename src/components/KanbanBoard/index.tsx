import { FC, useCallback } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Board } from '../Board';
import { Id } from '../../../convex/_generated/dataModel';
import { ColumnType } from '../Board/types';

export interface KanbanBoardProps {
  boardId: Id<"boards">;
  onTaskSelect?: (taskId: Id<"tasks">) => void;
}

export const KanbanBoard: FC<KanbanBoardProps> = ({
  boardId,
  onTaskSelect
}) => {
  const moveTask = useMutation(api.tasks.moveTask);
  
  const handleTaskClick = useCallback((taskId: Id<"tasks">) => {
    onTaskSelect?.(taskId);
  }, [onTaskSelect]);
  
  const handleColumnDrop = useCallback(async (
    taskId: Id<"tasks">,
    newColumn: ColumnType
  ) => {
    try {
      await moveTask({
        taskId,
        newColumn,
        newPosition: 0
      });
    } catch (error) {
      console.error('Failed to move task:', error);
    }
  }, [moveTask]);
  
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Board
        boardId={boardId}
        onTaskClick={handleTaskClick}
        onColumnDrop={handleColumnDrop}
      />
    </div>
  );
};

export default KanbanBoard;