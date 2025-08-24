import { FC, useMemo, useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
// @ts-ignore - These may not exist if Convex is not configured
import { api } from '../../../convex/_generated/api';
// @ts-ignore - These may not exist if Convex is not configured
import { Id } from '../../../convex/_generated/dataModel';
import { Column } from './Column';
import { BoardHeader } from './BoardHeader';
import { BoardLoading, BoardNotFound } from './BoardStates';
import { BoardProps, ColumnType } from './types';
import { COLUMN_CONFIG, PRIORITY_ORDER } from './constants';
import { useRealtimeSync } from '../../hooks/useRealtimeSync';
import { RealtimeIndicator } from '../RealtimeIndicator';
import { ActiveUsers } from '../ActiveUsers';
import { DeprecatedTasksModal } from '../DeprecatedTasksModal';
import { CreateTaskModal } from '../CreateTaskModal';
import { AutoTriggerToggle } from '../AutoTriggerToggle';
import { AnalyticsModal } from '../AnalyticsModal';
import { Button } from "../../lib/ui-lib";

export const Board: FC<BoardProps> = ({ boardId, onTaskClick }) => {
  console.log('[Board] Rendering with boardId:', boardId);
  
  const [showDeprecatedTasks, setShowDeprecatedTasks] =
    useState(false);
  const [showCreateTaskModal, setShowCreateTaskModal] =
    useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Create stable user identifiers
  const { userId, userName } = useMemo(
    () => ({
      userId: `user-${Math.random().toString(36).substr(2, 9)}`,
      userName: 'Anonymous User',
    }),
    []
  ); // Empty dependency array ensures these values are created only once

  // Use mock data when Convex is not configured
  const useMockData = !import.meta.env.VITE_CONVEX_URL || 
                      import.meta.env.VITE_CONVEX_URL === 'https://your-project.convex.cloud';

  const moveTask = useMockData ? null : useMutation(api.tasks.moveTask);
  const moveTaskWithAutoTrigger = useMockData ? null : useMutation(
    api.autoTrigger.moveTaskWithAutoTrigger
  );

  let board, tasks;

  if (useMockData) {
    // Mock empty board for template
    board = {
      _id: boardId,
      name: 'Template Kanban Board',
      description: 'This is a template board. Configure Convex to see real data.',
      createdAt: Date.now()
    };
    tasks = [];
    console.log('[Board] Using mock data - empty board');
  } else {
    try {
      board = useQuery(api.boards.getBoardById, { boardId });
      tasks = useQuery(api.tasks.getTasksByBoard, { boardId });
      console.log('[Board] Query results - board:', board, 'tasks:', tasks);
    } catch (error) {
      console.log('[Board] Query error:', error);
      // Fallback to empty board on error
      board = {
        _id: boardId,
        name: 'Kanban Board',
        description: 'Unable to connect to backend',
        createdAt: Date.now()
      };
      tasks = [];
    }
  }

  const isLoading = board === undefined || tasks === undefined;
  console.log('[Board] Loading state - isLoading:', isLoading, 'board:', board, 'tasks:', tasks);
  
  const { activeUsers, isConnected, boardData, broadcastMove } =
    useRealtimeSync(boardId, userId, userName);

  const getTasksForColumn = (columnKey: ColumnType): any[] => {
    if (!tasks) return [];

    const columnTasks = tasks.filter(
      (task: any) => task.column === columnKey
    );

    // Sort based on column type
    if (columnKey === 'new_task') {
      // Sort by creation date (ascending - oldest first)
      return columnTasks.sort((a: any, b: any) => {
        const aCreated = a._creationTime || 0;
        const bCreated = b._creationTime || 0;
        return aCreated - bCreated;
      });
    } else if (
      ['developed', 'human_approved', 'done'].includes(columnKey)
    ) {
      // Sort by modification date (descending - newest first)
      return columnTasks.sort((a: any, b: any) => {
        const aModified = a.lastModifiedAt || a._creationTime || 0;
        const bModified = b.lastModifiedAt || b._creationTime || 0;
        return bModified - aModified;
      });
    } else {
      // Default: sort by priority for other columns
      return columnTasks.sort((a: any, b: any) => {
        const aPriority = PRIORITY_ORDER[a.priority] ?? 4;
        const bPriority = PRIORITY_ORDER[b.priority] ?? 4;
        return aPriority - bPriority;
      });
    }
  };

  const handleTaskDrop = async (
    taskId: Id<'tasks'>,
    toColumn: string
  ) => {
    if (useMockData) {
      console.log('[Board] Mock mode - task move not persisted');
      return;
    }
    
    try {
      const task = tasks?.find((t: any) => t._id === taskId);
      const fromColumn = task?.column || 'unknown';

      const tasksInColumn = getTasksForColumn(toColumn as ColumnType);
      const newPosition = tasksInColumn.length;

      // Use auto-trigger mutation for moves to human_approved
      if (moveTaskWithAutoTrigger) {
        await moveTaskWithAutoTrigger({
          taskId,
          newColumn: toColumn,
          newPosition,
        });
      }
    } catch (error) {
      console.error('Failed to move task:', error);
    }
  };

  if (isLoading && !board) return <BoardLoading />;
  if (!board) return <BoardNotFound />;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b">
        <BoardHeader
          name={board.name}
          description={board.description}
        />
        <div className="flex items-center gap-4">
          <Button
            variant="default"
            onClick={() => setShowCreateTaskModal(true)}
          >
            ➕ New Task
          </Button>
          <AutoTriggerToggle />
          <Button
            onClick={() => setShowDeprecatedTasks(true)}
            variant="secondary"
          >
            📁 Deprecated
          </Button>
          <Button
            onClick={() => setShowAnalytics(true)}
            variant="default"
            className="bg-purple-600 hover:bg-purple-700"
          >
            📊 Analytics
          </Button>
          <div className="w-px h-8 bg-gray-300" />
          <ActiveUsers users={activeUsers} />
          <RealtimeIndicator
            isConnected={isConnected}
            activeUserCount={activeUsers.length}
            lastSync={boardData?.lastUpdated}
          />
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="grid grid-cols-6 gap-4 p-4 min-w-[1200px] h-full">
          {COLUMN_CONFIG.map((column) => {
            return (
              <div key={column.key} className="h-full">
                <Column
                  column={column}
                  tasks={getTasksForColumn(column.key)}
                  onTaskClick={onTaskClick}
                  onTaskDrop={handleTaskDrop}
                  isLoading={isLoading}
                />
              </div>
            );
          })}
        </div>
      </div>

      <CreateTaskModal
        isOpen={showCreateTaskModal}
        onClose={() => setShowCreateTaskModal(false)}
        boardId={boardId}
      />

      <DeprecatedTasksModal
        isOpen={showDeprecatedTasks}
        onClose={() => setShowDeprecatedTasks(false)}
        boardId={boardId}
      />

      <AnalyticsModal
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
        boardId={boardId}
      />
    </div>
  );
};

export default Board;
