import { useState, useEffect } from 'react';
import { OnboardingState } from '../components/OnboardingFlow/types';

const STORAGE_KEY = 'meta-app-onboarding-state';
const STORAGE_VERSION = '1.0';

interface StoredOnboardingState extends OnboardingState {
  version: string;
  timestamp: number;
}

export function useOnboardingPersistence(initialState: OnboardingState) {
  const [state, setState] = useState<OnboardingState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: StoredOnboardingState = JSON.parse(stored);
        
        // Check version compatibility
        if (parsed.version === STORAGE_VERSION) {
          // Check if state is not too old (24 hours)
          const ageInHours = (Date.now() - parsed.timestamp) / (1000 * 60 * 60);
          if (ageInHours < 24) {
            // Remove version and timestamp from state
            const { version, timestamp, ...onboardingState } = parsed;
            return onboardingState;
          }
        }
      }
    } catch (error) {
      // Silently fail and use initial state
    }
    
    return initialState;
  });

  // Save state whenever it changes
  useEffect(() => {
    try {
      const toStore: StoredOnboardingState = {
        ...state,
        version: STORAGE_VERSION,
        timestamp: Date.now()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch (error) {
      // Silently fail - state will be lost on refresh
    }
  }, [state]);

  const clearPersistedState = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Silently fail
    }
  };

  const updateState = (updates: Partial<OnboardingState>) => {
    setState(prev => ({
      ...prev,
      ...updates
    }));
  };

  return {
    state,
    updateState,
    clearPersistedState
  };
}