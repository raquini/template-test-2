import { useState, useEffect } from 'react';
import { setupDetection } from '../services/setupDetection';

interface UseSetupDetectionResult {
  isLoading: boolean;
  isConfigured: boolean;
  needsSetup: boolean;
  hasConvexUrl: boolean;
  convexConnected: boolean;
  missingConfigs: string[];
  error?: string;
  refreshStatus: () => Promise<void>;
}

export function useSetupDetection(): UseSetupDetectionResult {
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState({
    isConfigured: false,
    hasConvexUrl: false,
    convexConnected: false,
    missingConfigs: [] as string[],
    error: undefined as string | undefined
  });

  const checkSetup = async () => {
    setIsLoading(true);
    try {
      const detectionResult = await setupDetection.detectSetupStatus();
      setStatus(detectionResult);
    } catch (error) {
      setStatus({
        isConfigured: false,
        hasConvexUrl: false,
        convexConnected: false,
        missingConfigs: ['Failed to detect setup status'],
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkSetup();
  }, []);

  const needsSetup = setupDetection.isSetupRequired();

  return {
    isLoading,
    isConfigured: status.isConfigured,
    needsSetup,
    hasConvexUrl: status.hasConvexUrl,
    convexConnected: status.convexConnected,
    missingConfigs: status.missingConfigs,
    error: status.error,
    refreshStatus: checkSetup
  };
}