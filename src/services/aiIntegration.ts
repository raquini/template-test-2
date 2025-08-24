import { ProjectInfo } from '../components/OnboardingFlow/types';

export interface AIBoardCreationData {
  projectName: string;
  projectDescription: string;
  projectType?: string;
  techStack?: string[];
  teamSize?: string;
  timeline?: string;
}

export class AIIntegrationService {
  private static instance: AIIntegrationService;
  
  private constructor() {}
  
  static getInstance(): AIIntegrationService {
    if (!AIIntegrationService.instance) {
      AIIntegrationService.instance = new AIIntegrationService();
    }
    return AIIntegrationService.instance;
  }
  
  transformProjectInfoToAIFormat(projectInfo: ProjectInfo): AIBoardCreationData {
    return {
      projectName: projectInfo.name || '',
      projectDescription: projectInfo.description || '',
      projectType: projectInfo.type,
      techStack: projectInfo.techStack,
      teamSize: projectInfo.teamSize,
      timeline: projectInfo.timeline
    };
  }
  
  generateProjectContext(projectInfo: ProjectInfo): string {
    const parts: string[] = [];
    
    if (projectInfo.name) {
      parts.push(`Project: ${projectInfo.name}`);
    }
    
    if (projectInfo.description) {
      parts.push(`Description: ${projectInfo.description}`);
    }
    
    if (projectInfo.type) {
      const typeMap: Record<string, string> = {
        'web-app': 'Web Application',
        'mobile-app': 'Mobile Application',
        'api': 'API/Backend Service',
        'library': 'Library/Package',
        'other': 'Other'
      };
      parts.push(`Type: ${typeMap[projectInfo.type] || projectInfo.type}`);
    }
    
    if (projectInfo.techStack && projectInfo.techStack.length > 0) {
      parts.push(`Technologies: ${projectInfo.techStack.join(', ')}`);
    }
    
    if (projectInfo.teamSize) {
      const sizeMap: Record<string, string> = {
        'solo': 'Solo Developer',
        'small': 'Small Team (2-5 developers)',
        'medium': 'Medium Team (6-20 developers)',
        'large': 'Large Team (20+ developers)'
      };
      parts.push(`Team Size: ${sizeMap[projectInfo.teamSize] || projectInfo.teamSize}`);
    }
    
    if (projectInfo.timeline) {
      parts.push(`Timeline: ${projectInfo.timeline}`);
    }
    
    return parts.join('\n\n');
  }
  
  async validateAPIKey(): Promise<boolean> {
    const apiKey = localStorage.getItem('anthropic-api-key');
    return !!apiKey && apiKey.length > 0;
  }
  
  getAPIKey(): string | null {
    return localStorage.getItem('anthropic-api-key');
  }
  
  setAPIKey(key: string): void {
    localStorage.setItem('anthropic-api-key', key);
  }
  
  clearAPIKey(): void {
    localStorage.removeItem('anthropic-api-key');
  }
  
  handleAIError(error: any): string {
    if (error.message?.includes('API key')) {
      return 'API key is missing or invalid. Please configure your Anthropic API key in settings.';
    }
    
    if (error.message?.includes('rate limit')) {
      return 'API rate limit exceeded. Please try again in a few moments.';
    }
    
    if (error.message?.includes('network')) {
      return 'Network error. Please check your internet connection and try again.';
    }
    
    return 'An error occurred while generating the board. Please try again or use manual creation.';
  }
}

export const aiIntegrationService = AIIntegrationService.getInstance();