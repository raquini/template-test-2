import { Id } from '../../convex/_generated/dataModel';
import { api } from '../../convex/_generated/api';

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

interface StorageState {
  isConvexConnected: boolean;
  hasMigratedToConvex: boolean;
  configId?: Id<'configurations'>;
}

export class ConfigurationStorageService {
  private static instance: ConfigurationStorageService;
  private readonly STORAGE_KEY = 'meta-app-config';
  private readonly STATE_KEY = 'meta-app-storage-state';
  private state: StorageState;

  private constructor() {
    this.state = this.loadState();
  }

  static getInstance(): ConfigurationStorageService {
    if (!ConfigurationStorageService.instance) {
      ConfigurationStorageService.instance = new ConfigurationStorageService();
    }
    return ConfigurationStorageService.instance;
  }

  private loadState(): StorageState {
    try {
      const stateJson = localStorage.getItem(this.STATE_KEY);
      if (stateJson) {
        return JSON.parse(stateJson);
      }
    } catch (error) {
      console.error('Failed to load storage state:', error);
    }
    return {
      isConvexConnected: false,
      hasMigratedToConvex: false
    };
  }

  private saveState(): void {
    try {
      localStorage.setItem(this.STATE_KEY, JSON.stringify(this.state));
    } catch (error) {
      console.error('Failed to save storage state:', error);
    }
  }

  getConfiguration(): Configuration {
    try {
      const configJson = localStorage.getItem(this.STORAGE_KEY);
      if (configJson) {
        const config = JSON.parse(configJson);
        return this.validateConfiguration(config);
      }
    } catch (error) {
      console.error('Failed to load configuration:', error);
    }
    return this.getDefaultConfiguration();
  }

  saveConfiguration(config: Configuration): boolean {
    try {
      const validatedConfig = this.validateConfiguration(config);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(validatedConfig));
      return true;
    } catch (error) {
      console.error('Failed to save configuration:', error);
      return false;
    }
  }

  updateConfiguration(updates: Partial<Configuration>): boolean {
    try {
      const currentConfig = this.getConfiguration();
      const updatedConfig = { ...currentConfig, ...updates };
      return this.saveConfiguration(updatedConfig);
    } catch (error) {
      console.error('Failed to update configuration:', error);
      return false;
    }
  }

  clearConfiguration(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.STATE_KEY);
      this.state = {
        isConvexConnected: false,
        hasMigratedToConvex: false
      };
    } catch (error) {
      console.error('Failed to clear configuration:', error);
    }
  }

  private validateConfiguration(config: unknown): Configuration {
    if (typeof config !== 'object' || config === null) {
      throw new Error('Invalid configuration format');
    }

    const validConfig = config as Configuration;

    if (validConfig.convexUrl && typeof validConfig.convexUrl !== 'string') {
      throw new Error('Invalid convexUrl format');
    }

    if (validConfig.convexDeployment && typeof validConfig.convexDeployment !== 'string') {
      throw new Error('Invalid convexDeployment format');
    }

    if (validConfig.anthropicApiKey && typeof validConfig.anthropicApiKey !== 'string') {
      throw new Error('Invalid anthropicApiKey format');
    }

    if (validConfig.githubToken && typeof validConfig.githubToken !== 'string') {
      throw new Error('Invalid githubToken format');
    }

    if (validConfig.enableAiFeatures !== undefined && typeof validConfig.enableAiFeatures !== 'boolean') {
      throw new Error('Invalid enableAiFeatures format');
    }

    if (validConfig.enableGithubIntegration !== undefined && typeof validConfig.enableGithubIntegration !== 'boolean') {
      throw new Error('Invalid enableGithubIntegration format');
    }

    return validConfig;
  }

  private getDefaultConfiguration(): Configuration {
    return {
      enableAiFeatures: true,
      enableGithubIntegration: false
    };
  }

  async migrateToConvex(convexClient: any): Promise<boolean> {
    if (this.state.hasMigratedToConvex) {
      return true;
    }

    try {
      const config = this.getConfiguration();
      
      if (Object.keys(config).length === 0) {
        this.state.hasMigratedToConvex = true;
        this.saveState();
        return true;
      }

      const configId = await convexClient.mutation(api.configurations.create, config);
      
      this.state.configId = configId;
      this.state.hasMigratedToConvex = true;
      this.state.isConvexConnected = true;
      this.saveState();

      this.cleanupLocalStorage();
      
      return true;
    } catch (error) {
      console.error('Failed to migrate configuration to Convex:', error);
      this.state.isConvexConnected = false;
      this.saveState();
      return false;
    }
  }

  private cleanupLocalStorage(): void {
    try {
      const state = JSON.stringify(this.state);
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.setItem(this.STATE_KEY, state);
    } catch (error) {
      console.error('Failed to cleanup localStorage:', error);
    }
  }

  async loadFromConvex(convexClient: any): Promise<Configuration | null> {
    if (!this.state.configId) {
      return null;
    }

    try {
      const config = await convexClient.query(api.configurations.getById, {
        id: this.state.configId
      });
      return config;
    } catch (error) {
      console.error('Failed to load configuration from Convex:', error);
      return null;
    }
  }

  isConfigured(): boolean {
    const config = this.getConfiguration();
    return !!(config.convexUrl || this.state.hasMigratedToConvex);
  }

  getStorageState(): StorageState {
    return { ...this.state };
  }

  setConvexConnected(connected: boolean): void {
    this.state.isConvexConnected = connected;
    this.saveState();
  }
}

export const configurationStorage = ConfigurationStorageService.getInstance();