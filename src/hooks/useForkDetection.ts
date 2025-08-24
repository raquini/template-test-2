import { useState, useEffect } from 'react';
import { forkDetectionService, ForkStatus } from '../services/forkDetectionService';

export interface UseForkDetectionResult {
  forkStatus: ForkStatus | null;
  isDetecting: boolean;
  error: Error | null;
  checkForkStatus: () => Promise<void>;
  markContextGenerated: () => void;
}

export function useForkDetection(): UseForkDetectionResult {
  const [forkStatus, setForkStatus] = useState<ForkStatus | null>(null);
  const [isDetecting, setIsDetecting] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const checkForkStatus = async () => {
    setIsDetecting(true);
    setError(null);
    
    try {
      const status = await forkDetectionService.detectForkStatus();
      setForkStatus(status);
      
      // Initialize fork if needed
      if (status.isFreshFork) {
        await forkDetectionService.initializeForkedRepository();
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Fork detection failed');
      setError(error);
      console.error('Fork detection error:', error);
    } finally {
      setIsDetecting(false);
    }
  };

  const markContextGenerated = () => {
    forkDetectionService.markContextAsGenerated();
    forkDetectionService.completeOnboarding();
    
    // Update local state
    if (forkStatus) {
      setForkStatus({
        ...forkStatus,
        isFreshFork: false,
        needsContextRegeneration: false
      });
    }
  };

  useEffect(() => {
    checkForkStatus();
  }, []);

  return {
    forkStatus,
    isDetecting,
    error,
    checkForkStatus,
    markContextGenerated
  };
}