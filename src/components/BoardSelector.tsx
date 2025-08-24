import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import { BoardCreationModal } from './BoardCreationModal';
import { Button, Input } from "../lib/ui-lib";

export const BoardSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewBoardModal, setShowNewBoardModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { id: currentBoardId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const boards = useQuery(api.boards.getBoardList);
  const currentBoard = useQuery(
    api.boards.getBoardById,
    currentBoardId ? { boardId: currentBoardId as Id<"boards"> } : 'skip'
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleBoardSelect = (boardId: string) => {
    navigate(`/board/${boardId}`);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleCreateNewBoard = () => {
    setIsOpen(false);
    setShowNewBoardModal(true);
  };

  const filteredBoards = boards?.filter(board =>
    board.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    board.description?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const activeBoards = filteredBoards.filter(b => b.isActive);
  const archivedBoards = filteredBoards.filter(b => !b.isActive);

  return (
    <>
      <div className="relative" ref={dropdownRef}>
        <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="flex items-center gap-2"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="text-left">
          {currentBoard ? (
            <>
              <div className="font-medium text-gray-900">{currentBoard.name}</div>
              {currentBoard.githubOwner && currentBoard.githubRepo && (
                <div className="text-xs text-gray-500">
                  🔗 {currentBoard.githubOwner}/{currentBoard.githubRepo}
                </div>
              )}
            </>
          ) : (
            <div className="font-medium text-gray-900">Select Board</div>
          )}
        </div>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-3 border-b">
            <Input
              type="text"
              placeholder="Search boards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>

          <div className="max-h-96 overflow-y-auto">
            {activeBoards.length > 0 && (
              <div>
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
                  Active Boards
                </div>
                {activeBoards.map((board) => (
                  <Button
                    key={board._id}
                    onClick={() => handleBoardSelect(board._id)}
                    variant="ghost"
                    className={`w-full justify-start text-left px-3 py-2 hover:bg-gray-50 ${
                      currentBoardId === board._id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">
                          {board.name}
                          {currentBoardId === board._id && (
                            <span className="ml-2 text-blue-600">✓</span>
                          )}
                        </div>
                        {board.description && (
                          <div className="text-sm text-gray-500 truncate">
                            {board.description}
                          </div>
                        )}
                        {board.githubOwner && board.githubRepo && (
                          <div className="text-xs text-gray-400 mt-1">
                            🔗 {board.githubOwner}/{board.githubRepo}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-700">
                          {board.taskCount || 0}
                        </div>
                        <div className="text-xs text-gray-500">tasks</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {archivedBoards.length > 0 && (
              <div>
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
                  Archived Boards
                </div>
                {archivedBoards.map((board) => (
                  <Button
                    key={board._id}
                    onClick={() => handleBoardSelect(board._id)}
                    variant="ghost"
                    className={`w-full justify-start text-left px-3 py-2 hover:bg-gray-50 opacity-60 ${
                      currentBoardId === board._id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-700">
                          {board.name}
                          {currentBoardId === board._id && (
                            <span className="ml-2 text-blue-600">✓</span>
                          )}
                        </div>
                        {board.description && (
                          <div className="text-sm text-gray-500 truncate">
                            {board.description}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-600">
                          {board.taskCount || 0}
                        </div>
                        <div className="text-xs text-gray-500">tasks</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {filteredBoards.length === 0 && (
              <div className="px-3 py-8 text-center text-gray-500">
                {searchQuery ? 'No boards match your search' : 'No boards available'}
              </div>
            )}
          </div>

          <div className="border-t p-2">
            <Button
              onClick={handleCreateNewBoard}
              variant="ghost"
              className="w-full justify-start px-3 py-2 hover:bg-blue-50 text-blue-600"
            >
              <span className="text-lg mr-2">+</span>
              <span>Create New Board</span>
            </Button>
          </div>
        </div>
      )}
      </div>
      
      <BoardCreationModal 
        isOpen={showNewBoardModal}
        onClose={() => setShowNewBoardModal(false)}
      />
    </>
  );
};