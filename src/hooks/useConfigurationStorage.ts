import { useState, useEffect, useCallback } from 'react';
import { useConvex } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { configurationStorage } from '../services/configurationStorage';

interface Configuration {
  convexUrl?: string;
  convexDeployment?: string;
  anthropicApiKey?: string;
  githubToken?: string;
  githubOwner?: string;
  githubRepo?: string;
  enableAiFeatures?: boolean;
  enableGithubIntegration?: boolean;
  [key: string]: unknown;
}

interface UseConfigurationStorageReturn {
  configuration: Configuration;
  updateConfiguration: (updates: Partial<Configuration>) => Promise<boolean>;
  saveConfiguration: (config: Configuration) => Promise<boolean>;
  clearConfiguration: () => void;
  isConfigured: boolean;
  isMigrated: boolean;
  isLoading: boolean;
  error: string | null;
}

export function useConfigurationStorage(): UseConfigurationStorageReturn {
  const convex = useConvex();
  const [configuration, setConfiguration] = useState<Configuration>(() => 
    configurationStorage.getConfiguration()
  );
  const [isMigrated, setIsMigrated] = useState(() => 
    configurationStorage.getStorageState().hasMigratedToConvex
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAndMigrate = async () => {
      if (!convex) {
        configurationStorage.setConvexConnected(false);
        return;
      }

      configurationStorage.setConvexConnected(true);
      
      const state = configurationStorage.getStorageState();
      if (!state.hasMigratedToConvex) {
        setIsLoading(true);
        setError(null);
        
        try {
          const migrationSuccess = await configurationStorage.migrateToConvex(convex);
          
          if (migrationSuccess) {
            setIsMigrated(true);
            const convexConfig = await configurationStorage.loadFromConvex(convex);
            if (convexConfig) {
              setConfiguration(convexConfig);
            }
          } else {
            setError('Failed to migrate configuration to Convex');
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Migration failed';
          setError(errorMessage);
          console.error('Migration error:', err);
        } finally {
          setIsLoading(false);
        }
      } else if (state.configId) {
        setIsLoading(true);
        try {
          const convexConfig = await configurationStorage.loadFromConvex(convex);
          if (convexConfig) {
            setConfiguration(convexConfig);
          }
        } catch (err) {
          console.error('Failed to load configuration from Convex:', err);
        } finally {
          setIsLoading(false);
        }
      }
    };

    checkAndMigrate();
  }, [convex]);

  const updateConfiguration = useCallback(async (updates: Partial<Configuration>): Promise<boolean> => {
    setError(null);
    
    try {
      const state = configurationStorage.getStorageState();
      
      if (state.hasMigratedToConvex && state.configId && convex) {
        await convex.mutation(api.configurations.update, {
          id: state.configId,
          updates
        });
        
        const updatedConfig = { ...configuration, ...updates };
        setConfiguration(updatedConfig);
        return true;
      } else {
        const success = configurationStorage.updateConfiguration(updates);
        if (success) {
          setConfiguration(configurationStorage.getConfiguration());
        }
        return success;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Update failed';
      setError(errorMessage);
      return false;
    }
  }, [configuration, convex]);

  const saveConfiguration = useCallback(async (config: Configuration): Promise<boolean> => {
    setError(null);
    
    try {
      const state = configurationStorage.getStorageState();
      
      if (state.hasMigratedToConvex && state.configId && convex) {
        await convex.mutation(api.configurations.update, {
          id: state.configId,
          updates: config
        });
        
        setConfiguration(config);
        return true;
      } else {
        const success = configurationStorage.saveConfiguration(config);
        if (success) {
          setConfiguration(config);
        }
        return success;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Save failed';
      setError(errorMessage);
      return false;
    }
  }, [convex]);

  const clearConfiguration = useCallback(() => {
    configurationStorage.clearConfiguration();
    setConfiguration(configurationStorage.getConfiguration());
    setIsMigrated(false);
    setError(null);
  }, []);

  const isConfigured = configurationStorage.isConfigured();

  return {
    configuration,
    updateConfiguration,
    saveConfiguration,
    clearConfiguration,
    isConfigured,
    isMigrated,
    isLoading,
    error
  };
}