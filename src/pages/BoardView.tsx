import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import { BoardOverview } from '../components/BoardView/BoardOverview';
import { KanbanColumns } from '../components/BoardView/KanbanColumns';
import { LoadingState } from '../components/BoardView/LoadingState';
import { ErrorState } from '../components/BoardView/ErrorState';

type TabType = 'overview' | 'kanban';

export const BoardView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  
  const board = useQuery(
    api.boards.getBoardById, 
    id ? { boardId: id as Id<"boards"> } : "skip"
  );

  if (!id) {
    return <ErrorState message="No board ID provided" />;
  }

  if (board === undefined) {
    return <LoadingState />;
  }

  if (board === null) {
    return <ErrorState message="Board not found" />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <BoardHeader 
        boardName={board.boardName || board.name} 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'overview' ? (
          <BoardOverview board={board} />
        ) : (
          <KanbanColumns board={board} boardId={id as Id<"boards">} />
        )}
      </div>
    </div>
  );
};

interface BoardHeaderProps {
  boardName: string;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const BoardHeader: React.FC<BoardHeaderProps> = ({ 
  boardName, 
  activeTab, 
  onTabChange 
}) => {
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="py-4">
          <h1 className="text-2xl font-bold text-gray-900">{boardName}</h1>
        </div>
        
        <div className="flex space-x-8">
          <TabButton
            label="Overview"
            active={activeTab === 'overview'}
            onClick={() => onTabChange('overview')}
          />
          <TabButton
            label="Kanban Board"
            active={activeTab === 'kanban'}
            onClick={() => onTabChange('kanban')}
          />
        </div>
      </div>
    </div>
  );
};

interface TabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        pb-3 px-1 border-b-2 font-medium text-sm transition-colors
        ${active 
          ? 'border-blue-600 text-blue-600' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        }
      `}
    >
      {label}
    </button>
  );
};