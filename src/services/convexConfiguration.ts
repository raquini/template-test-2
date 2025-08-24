interface ConvexConfig {
  url: string;
  deployment?: string;
  isValid: boolean;
}

export class ConvexConfigurationService {
  private static instance: ConvexConfigurationService;
  
  private constructor() {}

  static getInstance(): ConvexConfigurationService {
    if (!ConvexConfigurationService.instance) {
      ConvexConfigurationService.instance = new ConvexConfigurationService();
    }
    return ConvexConfigurationService.instance;
  }

  parseConvexUrl(url: string): ConvexConfig | null {
    try {
      const urlObj = new URL(url);
      
      if (!urlObj.hostname.includes('convex.cloud')) {
        return null;
      }

      // Extract deployment name from URL (e.g., "gentle-panda-123" from "https://gentle-panda-123.convex.cloud")
      const deployment = urlObj.hostname.split('.')[0];
      
      return {
        url: url.trim(),
        deployment,
        isValid: true
      };
    } catch {
      return null;
    }
  }

  async testConnection(url: string): Promise<{ success: boolean; error?: string }> {
    try {
      // In a real implementation, we would test the actual Convex connection
      // For now, we validate the URL format and simulate a connection test
      const config = this.parseConvexUrl(url);
      
      if (!config) {
        return { 
          success: false, 
          error: 'Invalid Convex URL format' 
        };
      }

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In production, you'd make an actual API call to verify the deployment
      // For now, we'll consider it successful if the URL is valid
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Connection test failed' 
      };
    }
  }

  saveConfiguration(url: string): boolean {
    try {
      const config = this.parseConvexUrl(url);
      
      if (!config) {
        return false;
      }

      // Save to localStorage
      localStorage.setItem('convex-url', config.url);
      localStorage.setItem('convex-deployment', config.deployment || '');
      
      // Mark configuration as complete
      localStorage.setItem('convex-configured', 'true');
      
      // Save to meta-app-config as well for compatibility
      const existingConfig = localStorage.getItem('meta-app-config');
      const metaConfig = existingConfig ? JSON.parse(existingConfig) : {};
      metaConfig.convexUrl = config.url;
      localStorage.setItem('meta-app-config', JSON.stringify(metaConfig));
      
      return true;
    } catch {
      return false;
    }
  }

  getConfiguration(): ConvexConfig | null {
    try {
      const url = localStorage.getItem('convex-url');
      const deployment = localStorage.getItem('convex-deployment');
      
      if (!url) {
        return null;
      }

      return {
        url,
        deployment: deployment || undefined,
        isValid: true
      };
    } catch {
      return null;
    }
  }

  clearConfiguration(): void {
    localStorage.removeItem('convex-url');
    localStorage.removeItem('convex-deployment');
    localStorage.removeItem('convex-configured');
  }

  isConfigured(): boolean {
    return localStorage.getItem('convex-configured') === 'true';
  }
}

export const convexConfig = ConvexConfigurationService.getInstance();