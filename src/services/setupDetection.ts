import { configurationStorage } from './configurationStorage';

interface SetupStatus {
  isConfigured: boolean;
  hasConvexUrl: boolean;
  convexConnected: boolean;
  missingConfigs: string[];
  error?: string;
}

interface ConvexTestResult {
  connected: boolean;
  error?: string;
}

export class SetupDetectionService {
  private static instance: SetupDetectionService;
  private cachedStatus: SetupStatus | null = null;
  private lastCheck: number = 0;
  private readonly CACHE_DURATION = 60000; // 1 minute cache

  private constructor() {}

  static getInstance(): SetupDetectionService {
    if (!SetupDetectionService.instance) {
      SetupDetectionService.instance = new SetupDetectionService();
    }
    return SetupDetectionService.instance;
  }

  async detectSetupStatus(): Promise<SetupStatus> {
    const now = Date.now();
    if (this.cachedStatus && now - this.lastCheck < this.CACHE_DURATION) {
      return this.cachedStatus;
    }

    const status = await this.performDetection();
    this.cachedStatus = status;
    this.lastCheck = now;
    return status;
  }

  private async performDetection(): Promise<SetupStatus> {
    const missingConfigs: string[] = [];
    
    // First check configuration storage
    const storedConfig = configurationStorage.getConfiguration();
    
    // Then check environment variables as fallback
    const envConvexUrl = import.meta.env.VITE_CONVEX_URL;
    
    // Use stored config first, fall back to env vars
    const convexUrl = storedConfig.convexUrl || envConvexUrl;
    const hasConvexUrl = Boolean(convexUrl && convexUrl !== 'undefined');
    
    if (!hasConvexUrl) {
      missingConfigs.push('Convex URL');
    }

    // Test Convex connection if URL exists
    let convexConnected = false;
    let connectionError: string | undefined;
    
    if (hasConvexUrl) {
      const testResult = await this.testConvexConnection(convexUrl);
      convexConnected = testResult.connected;
      connectionError = testResult.error;
    }
    
    // Determine if setup is complete
    const isConfigured = hasConvexUrl && convexConnected && missingConfigs.length === 0;

    return {
      isConfigured,
      hasConvexUrl,
      convexConnected,
      missingConfigs,
      error: connectionError
    };
  }

  private async testConvexConnection(url: string): Promise<ConvexTestResult> {
    try {
      // Attempt a simple fetch to the Convex URL
      const response = await fetch(url, {
        method: 'HEAD',
        mode: 'no-cors' // Avoid CORS issues for this test
      });
      
      // If we get here without throwing, consider it a success
      // In no-cors mode, we can't read the response but no error means URL is reachable
      return { connected: true };
    } catch (error) {
      return {
        connected: false,
        error: error instanceof Error ? error.message : 'Connection failed'
      };
    }
  }

  getSavedConfiguration() {
    return configurationStorage.getConfiguration();
  }

  saveConfiguration(config: Record<string, string>) {
    const success = configurationStorage.saveConfiguration(config);
    if (success) {
      this.clearCache();
    }
    return success;
  }

  clearCache() {
    this.cachedStatus = null;
    this.lastCheck = 0;
  }

  isSetupRequired(): boolean {
    // Quick synchronous check for setup requirement
    const storedConfig = configurationStorage.getConfiguration();
    const envConvexUrl = import.meta.env.VITE_CONVEX_URL;
    
    // Use stored config first, fall back to env vars
    const convexUrl = storedConfig.convexUrl || envConvexUrl;
    const hasConvexUrl = Boolean(convexUrl && convexUrl !== 'undefined');
    
    // If no Convex URL, definitely need setup
    if (!hasConvexUrl) {
      return true;
    }
    
    // Check if user has completed onboarding
    const firstRunCompleted = localStorage.getItem('meta-app-first-run-completed');
    const isConfigured = configurationStorage.isConfigured();
    
    // Need setup if not configured and no first run completed
    return !isConfigured && !firstRunCompleted;
  }
}

export const setupDetection = SetupDetectionService.getInstance();