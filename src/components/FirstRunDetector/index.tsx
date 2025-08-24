import React, { ReactNode, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFirstRun } from '../../hooks/useFirstRun';
import { forkDetectionService } from '../../services/forkDetectionService';
import { OnboardingChat } from '../OnboardingChat';
import { LoadingScreen } from './LoadingScreen';
import { ErrorScreen } from './ErrorScreen';

interface FirstRunDetectorProps {
  children: ReactNode;
}

export const FirstRunDetector: React.FC<FirstRunDetectorProps> = ({ children }) => {
  const { isFirstRun, isLoading, error, resetFirstRun } = useFirstRun();
  const navigate = useNavigate();
  const [isForkDetecting, setIsForkDetecting] = useState(true);
  const [needsForkOnboarding, setNeedsForkOnboarding] = useState(false);

  useEffect(() => {
    const detectFork = async () => {
      try {
        const initialized = await forkDetectionService.initializeForkedRepository();
        if (initialized) {
          setNeedsForkOnboarding(true);
        } else {
          setNeedsForkOnboarding(forkDetectionService.shouldShowOnboarding());
        }
      } catch (error) {
        console.error('Fork detection error:', error);
      } finally {
        setIsForkDetecting(false);
      }
    };

    detectFork();
  }, []);

  const handleOnboardingComplete = useCallback(() => {
    // Mark fork onboarding as complete if applicable
    if (needsForkOnboarding) {
      forkDetectionService.completeOnboarding();
    }
    
    // The OnboardingChat component handles navigation to the board
    // This callback is only used as a fallback if navigation fails
    const boardId = localStorage.getItem('currentBoardId');
    if (boardId) {
      // Try to navigate to the board
      try {
        navigate(`/board/${boardId}`);
      } catch (navError) {
        console.error('Navigation failed, reloading:', navError);
        window.location.reload();
      }
    } else {
      // No board created, reload to reset state
      window.location.reload();
    }
  }, [navigate, needsForkOnboarding]);

  if (isLoading || isForkDetecting) {
    return <LoadingScreen />;
  }

  if (error) {
    return <ErrorScreen error={error} onRetry={resetFirstRun} />;
  }

  // Show onboarding for either first run or fresh fork
  if (isFirstRun === true || needsForkOnboarding) {
    return <OnboardingChat onComplete={handleOnboardingComplete} />;
  }

  return <>{children}</>;
};