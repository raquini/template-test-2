export interface ForkStatus {
  isForked: boolean;
  isFreshFork: boolean;
  remoteUrl?: string;
  parentRepository?: string;
  needsContextRegeneration: boolean;
}

export class ForkDetectionService {
  private static instance: ForkDetectionService;
  private readonly META_APP_REPO = 'github.com/raquini/meta-application';
  private readonly FORK_STATUS_KEY = 'meta-app-fork-status';
  private readonly CONTEXT_GENERATED_KEY = 'meta-app-context-generated';
  
  private constructor() {}
  
  static getInstance(): ForkDetectionService {
    if (!ForkDetectionService.instance) {
      ForkDetectionService.instance = new ForkDetectionService();
    }
    return ForkDetectionService.instance;
  }
  
  async detectForkStatus(): Promise<ForkStatus> {
    try {
      const remoteUrl = await this.getGitRemoteUrl();
      const isForked = this.isRepositoryForked(remoteUrl);
      const isFreshFork = isForked && !this.hasGeneratedContext();
      
      const status: ForkStatus = {
        isForked,
        isFreshFork,
        remoteUrl,
        parentRepository: isForked ? this.META_APP_REPO : undefined,
        needsContextRegeneration: isFreshFork
      };
      
      this.saveForkStatus(status);
      return status;
    } catch (error) {
      console.error('Error detecting fork status:', error);
      return {
        isForked: false,
        isFreshFork: false,
        needsContextRegeneration: false
      };
    }
  }
  
  private async getGitRemoteUrl(): Promise<string | undefined> {
    try {
      // In a real implementation, this would execute: git remote get-url origin
      // For browser environment, we'll check if we can detect from the URL or environment
      
      // Check if running in GitHub Codespaces or similar
      if (typeof window !== 'undefined') {
        const url = window.location.href;
        
        // Check for GitHub Codespaces or GitPod patterns
        if (url.includes('github.dev') || url.includes('gitpod.io')) {
          // Extract repository information from URL if possible
          const match = url.match(/github\.dev\/([^\/]+\/[^\/]+)/);
          if (match) {
            return `github.com/${match[1]}`;
          }
        }
      }
      
      // Check environment variables (would be set during build)
      if (typeof process !== 'undefined' && process.env) {
        const repoUrl = process.env.VITE_GIT_REMOTE_URL || process.env.GIT_REMOTE_URL;
        if (repoUrl) {
          return repoUrl;
        }
      }
      
      // Fallback: check localStorage for manually set repository URL
      const storedUrl = localStorage.getItem('meta-app-git-remote');
      if (storedUrl) {
        return storedUrl;
      }
      
      return undefined;
    } catch (error) {
      console.error('Error getting git remote URL:', error);
      return undefined;
    }
  }
  
  private isRepositoryForked(remoteUrl?: string): boolean {
    if (!remoteUrl) {
      return false;
    }
    
    // Check if the remote URL is NOT the original meta-application repository
    const normalizedUrl = remoteUrl.toLowerCase().replace(/\.git$/, '');
    const isOriginalRepo = normalizedUrl.includes(this.META_APP_REPO.toLowerCase());
    
    return !isOriginalRepo;
  }
  
  private hasGeneratedContext(): boolean {
    // Check if context files have been generated for this fork
    const contextGenerated = localStorage.getItem(this.CONTEXT_GENERATED_KEY);
    return contextGenerated === 'true';
  }
  
  private saveForkStatus(status: ForkStatus): void {
    localStorage.setItem(this.FORK_STATUS_KEY, JSON.stringify(status));
  }
  
  getForkStatus(): ForkStatus | null {
    const stored = localStorage.getItem(this.FORK_STATUS_KEY);
    return stored ? JSON.parse(stored) : null;
  }
  
  markContextAsGenerated(): void {
    localStorage.setItem(this.CONTEXT_GENERATED_KEY, 'true');
  }
  
  clearForkStatus(): void {
    localStorage.removeItem(this.FORK_STATUS_KEY);
    localStorage.removeItem(this.CONTEXT_GENERATED_KEY);
  }
  
  async createPlaceholderFiles(): Promise<void> {
    // Create placeholder CLAUDE.md
    const claudePlaceholder = `# Project Instructions - Pending Configuration

This project was forked from meta-application and needs to be configured.

## Next Steps

1. Complete the onboarding process to define your project
2. The AI will help you create a project specification
3. Context files will be automatically generated

## Temporary Instructions

Until configuration is complete:
- Follow standard React and TypeScript best practices
- Use Convex for backend operations
- Write clean, self-documenting code
- Maintain high test coverage

---

*This file will be replaced with project-specific instructions after onboarding.*`;

    // Create placeholder CONTEXT.md
    const contextPlaceholder = `# Project Context - Pending Configuration

## Status

This project is a fresh fork of meta-application and requires initialization.

## Setup Required

1. Run the application: \`npm run dev\`
2. Complete the onboarding flow
3. Define your project requirements
4. Context files will be regenerated automatically

## Fork Information

- **Forked from**: meta-application
- **Fork detected**: ${new Date().toISOString()}
- **Status**: Awaiting project configuration

---

*This file will be replaced with project-specific context after onboarding.*`;

    // Store placeholders in localStorage
    localStorage.setItem('project-claude-md', claudePlaceholder);
    localStorage.setItem('project-context-md', contextPlaceholder);
    
    console.log('Placeholder context files created for fresh fork');
  }
  
  async initializeForkedRepository(): Promise<boolean> {
    const status = await this.detectForkStatus();
    
    if (status.isFreshFork) {
      console.log('Fresh fork detected - preparing for context regeneration');
      await this.createPlaceholderFiles();
      
      // Mark that we need to show onboarding
      localStorage.setItem('meta-app-needs-onboarding', 'true');
      
      return true;
    }
    
    return false;
  }
  
  shouldShowOnboarding(): boolean {
    const needsOnboarding = localStorage.getItem('meta-app-needs-onboarding');
    const status = this.getForkStatus();
    
    return needsOnboarding === 'true' || (status?.isFreshFork && !this.hasGeneratedContext());
  }
  
  completeOnboarding(): void {
    localStorage.removeItem('meta-app-needs-onboarding');
    this.markContextAsGenerated();
    
    // Update fork status
    const status = this.getForkStatus();
    if (status) {
      status.isFreshFork = false;
      status.needsContextRegeneration = false;
      this.saveForkStatus(status);
    }
  }
}

export const forkDetectionService = ForkDetectionService.getInstance();