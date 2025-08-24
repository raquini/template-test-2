import { useEffect, useRef, useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';

export function useBoardInitialization() {
  const [boardId, setBoardId] = useState<Id<'boards'> | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const boards = useQuery(api.boards.getBoardList);
  const createBoard = useMutation(api.boards.createBoard);
  
  const initializationStarted = useRef(false);
  const initializationComplete = useRef(false);

  useEffect(() => {
    const initializeBoard = async () => {
      if (initializationStarted.current || initializationComplete.current) {
        return;
      }
      
      if (!boards) {
        return;
      }
      
      if (boards.length > 0) {
        // Try to get the board ID from localStorage first
        const lastViewedBoardId = localStorage.getItem('lastViewedBoardId');
        const lastViewedBoard = lastViewedBoardId ? 
          boards.find(b => b._id === lastViewedBoardId) : null;
        
        // Priority: last viewed > MVP Board > first active > first board
        const selectedBoard = lastViewedBoard || 
          boards.find(b => b.name === 'MVP Board') ||
          boards.find(b => b.isActive) || 
          boards[0];
        
        setBoardId(selectedBoard._id);
        localStorage.setItem('lastViewedBoardId', selectedBoard._id);
        initializationComplete.current = true;
        return;
      }
      
      initializationStarted.current = true;
      setIsInitializing(true);
      
      try {
        const newBoardId = await createBoard({
          name: 'Automated Kanban MVP',
          description: 'Self-hosted development board for the Automated Kanban project'
        });
        
        setBoardId(newBoardId);
        initializationComplete.current = true;
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to create board';
        setError(errorMessage);
        initializationStarted.current = false;
        
        setTimeout(() => {
          initializationStarted.current = false;
        }, 5000);
      } finally {
        setIsInitializing(false);
      }
    };
    
    initializeBoard();
  }, [boards]);

  return {
    boardId,
    isInitializing,
    error,
    boards
  };
}