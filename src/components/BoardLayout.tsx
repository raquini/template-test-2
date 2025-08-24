import { FC, useState } from 'react';
import { Id } from '../../convex/_generated/dataModel';
import { Board } from './Board/index';
import { useSelfManagement } from '../hooks/useSelfManagement';
import { ProjectHealth } from './ProjectHealth';
import { DailyReport } from './DailyReport';
import { AutoProgress } from './AutoProgress';
import { TaskDetailModal } from './TaskDetailModal';
import { BoardSettingsModal } from './BoardSettingsModal';
import { Button } from "../lib/ui-lib";

interface BoardLayoutProps {
  boardId: Id<'boards'>;
  boardName?: string;
}

export const BoardLayout: FC<BoardLayoutProps> = ({ boardId, boardName }) => {
  const [showSelfManagement, setShowSelfManagement] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [selectedTaskId, setSelectedTaskId] = useState<Id<'tasks'> | null>(null);
  const selfManagement = useSelfManagement(boardId);
  
  const handleTaskClick = (taskId: Id<'tasks'>) => {
    setSelectedTaskId(taskId);
  };
  
  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-3 bg-white border-b flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            {boardName || 'Board'}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setShowSettings(true)}
            variant="outline"
          >
            ⚙️ Settings
          </Button>
          <Button
            onClick={() => setShowSelfManagement(!showSelfManagement)}
            variant={showSelfManagement ? "default" : "secondary"}
          >
            🤖 Self-Management
          </Button>
        </div>
      </div>
      
      {showSelfManagement && selfManagement && boardId && (
        <div className="bg-gray-100 border-b p-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            <ProjectHealth 
              health={selfManagement.projectHealth}
              isCompact={false}
            />
            <DailyReport
              report={selfManagement.dailyReport}
              onOptimizePriorities={selfManagement.optimizePriorities}
              isOptimizing={selfManagement.isOptimizing}
            />
            <AutoProgress
              isEnabled={selfManagement.isAutoProgressEnabled}
              onToggle={selfManagement.toggleAutoProgress}
              onTrigger={selfManagement.triggerAutoProgress}
              lastTriggered={selfManagement.lastOptimization}
            />
          </div>
        </div>
      )}
      
      <div className="flex-1 overflow-hidden">
        <Board boardId={boardId} onTaskClick={handleTaskClick} />
      </div>
      
      <TaskDetailModal
        isOpen={!!selectedTaskId}
        onClose={() => setSelectedTaskId(null)}
        taskId={selectedTaskId}
      />
      
      <BoardSettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        boardId={boardId}
      />
    </div>
  );
};