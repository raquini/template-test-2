import { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export interface UseFirstRunResult {
  isFirstRun: boolean | null;
  isLoading: boolean;
  error: Error | null;
  resetFirstRun: () => void;
}

const FIRST_RUN_KEY = 'meta-app-first-run';
const FIRST_RUN_COMPLETED_KEY = 'meta-app-first-run-completed';

export function useFirstRun(): UseFirstRunResult {
  const [isFirstRun, setIsFirstRun] = useState<boolean | null>(null);
  const [error, setError] = useState<Error | null>(null);
  
  const boards = useQuery(api.boards.getBoardList);
  
  const isLoading = boards === undefined;
  
  // Check for test mode via URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const testOnboarding = urlParams.get('test-onboarding') === 'true';

  useEffect(() => {
    if (boards !== undefined) {
      try {
        // If test mode is enabled, force onboarding
        if (testOnboarding) {
          setIsFirstRun(true);
          setError(null);
          return;
        }
        
        const completedFirstRun = localStorage.getItem(FIRST_RUN_COMPLETED_KEY);
        
        if (completedFirstRun === 'true') {
          setIsFirstRun(false);
          return;
        }
        
        const hasNoBoards = !boards || boards.length === 0;
        
        const storedFirstRun = localStorage.getItem(FIRST_RUN_KEY);
        
        if (storedFirstRun === null) {
          setIsFirstRun(hasNoBoards);
          localStorage.setItem(FIRST_RUN_KEY, hasNoBoards.toString());
        } else {
          const shouldShowFirstRun = storedFirstRun === 'true' && hasNoBoards;
          setIsFirstRun(shouldShowFirstRun);
        }
        
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to check first run status'));
        setIsFirstRun(false);
      }
    }
  }, [boards, testOnboarding]);

  const resetFirstRun = () => {
    localStorage.removeItem(FIRST_RUN_KEY);
    localStorage.removeItem(FIRST_RUN_COMPLETED_KEY);
    setIsFirstRun(null);
  };

  return {
    isFirstRun,
    isLoading,
    error,
    resetFirstRun
  };
}

export function markFirstRunCompleted(): void {
  localStorage.setItem(FIRST_RUN_COMPLETED_KEY, 'true');
  localStorage.setItem(FIRST_RUN_KEY, 'false');
}