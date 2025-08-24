import { useEffect, useState, useCallback, useRef } from 'react';
import { useQuery, useMutation } from 'convex/react';
// @ts-ignore - These may not exist if Convex is not configured
import { api } from '../../convex/_generated/api';
// @ts-ignore - These may not exist if Convex is not configured
import { Id } from '../../convex/_generated/dataModel';

interface UseRealtimeSyncReturn {
  boardData: any;
  activeUsers: any[];
  recentActivities: any[];
  isConnected: boolean;
  updatePresence: (taskId?: Id<'tasks'>, column?: string) => void;
  broadcastMove: (taskId: Id<'tasks'>, from: string, to: string, position: number) => Promise<void>;
}

export const useRealtimeSync = (
  boardId: Id<'boards'>,
  userId: string = `user-${Date.now()}`,
  userName: string = 'Anonymous'
): UseRealtimeSyncReturn => {
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const presenceIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasInitialized = useRef<boolean>(false);
  
  // Check if we're in mock mode
  const useMockData = !import.meta.env.VITE_CONVEX_URL || 
                      import.meta.env.VITE_CONVEX_URL === 'https://your-project.convex.cloud';
  
  let boardData, activeUsers, recentActivities;
  
  if (useMockData) {
    // Return mock data when Convex is not configured
    boardData = { lastUpdated: Date.now() };
    activeUsers = [];
    recentActivities = [];
  } else {
    boardData = useQuery(api.realtime.subscribeToBoard, { boardId });
    activeUsers = useQuery(api.realtime.subscribeToPresence, { boardId }) || [];
    recentActivities = useQuery(api.realtime.getRecentActivities, { boardId, limit: 10 }) || [];
  }
  
  const updatePresenceMutation = useMockData ? null : useMutation(api.realtime.updateUserPresence);
  const removePresenceMutation = useMockData ? null : useMutation(api.realtime.removeUserPresence);
  const broadcastMoveMutation = useMockData ? null : useMutation(api.realtime.broadcastTaskMove);
  
  const updatePresence = useCallback(async (
    taskId?: Id<'tasks'>,
    column?: string
  ): Promise<void> => {
    if (!boardId || !userId || !updatePresenceMutation) return;
    
    try {
      await updatePresenceMutation({
        boardId,
        userId,
        userName,
        currentTask: taskId,
        currentColumn: column,
      });
    } catch (error) {
      console.error('Failed to update presence:', error);
    }
  }, [boardId, userId, userName, updatePresenceMutation]);
  
  const broadcastMove = useCallback(async (
    taskId: Id<'tasks'>,
    fromColumn: string,
    toColumn: string,
    newPosition: number
  ): Promise<void> => {
    if (!broadcastMoveMutation) return;
    
    try {
      await broadcastMoveMutation({
        boardId,
        taskId,
        fromColumn,
        toColumn,
        newPosition,
        movedBy: userName,
      });
    } catch (error) {
      console.error('Failed to broadcast move:', error);
      throw error;
    }
  }, [boardId, userName, broadcastMoveMutation]);
  
  useEffect(() => {
    const handleOnline = (): void => setIsConnected(true);
    const handleOffline = (): void => setIsConnected(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    setIsConnected(navigator.onLine);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  useEffect(() => {
    if (!boardId || !userId || hasInitialized.current) return;
    
    hasInitialized.current = true;
    
    const updatePresenceAsync = async () => {
      if (!updatePresenceMutation) return;
      
      try {
        await updatePresenceMutation({
          boardId,
          userId,
          userName,
        });
      } catch (error) {
        console.error('Failed to update presence:', error);
      }
    };
    
    // Initial presence update
    updatePresenceAsync();
    
    // Set up interval for periodic updates - only once
    const intervalId = setInterval(() => {
      updatePresenceAsync();
    }, 60000); // Update every 60 seconds instead of 30
    
    presenceIntervalRef.current = intervalId;
    
    // Cleanup function
    return () => {
      if (presenceIntervalRef.current) {
        clearInterval(presenceIntervalRef.current);
        presenceIntervalRef.current = null;
      }
      hasInitialized.current = false;
      
      // Remove presence on unmount
      if (removePresenceMutation) {
        removePresenceMutation({ boardId, userId }).catch(console.error);
      }
    };
    // Only depend on stable values - boardId and userId only change once
  }, [boardId, userId]);
  
  return {
    boardData,
    activeUsers,
    recentActivities,
    isConnected,
    updatePresence,
    broadcastMove,
  };
};