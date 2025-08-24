/**
 * Utility functions for fork detection and management
 */

export function setManualGitRemote(remoteUrl: string): void {
  localStorage.setItem('meta-app-git-remote', remoteUrl);
  console.log(`Git remote URL manually set to: ${remoteUrl}`);
}

export function clearManualGitRemote(): void {
  localStorage.removeItem('meta-app-git-remote');
  console.log('Manual git remote URL cleared');
}

export function simulateFork(repositoryUrl: string): void {
  // Set a non-meta-application remote URL to simulate a fork
  setManualGitRemote(repositoryUrl);
  
  // Clear context generation flag to trigger fresh fork detection
  localStorage.removeItem('meta-app-context-generated');
  localStorage.removeItem('meta-app-fork-status');
  
  console.log(`Fork simulation set for: ${repositoryUrl}`);
  console.log('Reload the page to trigger fork detection');
}

export function resetForkStatus(): void {
  // Clear all fork-related localStorage items
  localStorage.removeItem('meta-app-git-remote');
  localStorage.removeItem('meta-app-context-generated');
  localStorage.removeItem('meta-app-fork-status');
  localStorage.removeItem('meta-app-needs-onboarding');
  
  console.log('Fork status reset - application will behave as original repository');
}

// Expose utilities on window object for easy testing in console
if (typeof window !== 'undefined') {
  (window as any).forkUtils = {
    setManualGitRemote,
    clearManualGitRemote,
    simulateFork,
    resetForkStatus
  };
  
  console.log('Fork utilities available on window.forkUtils for testing:');
  console.log('- window.forkUtils.simulateFork("github.com/username/my-fork")');
  console.log('- window.forkUtils.resetForkStatus()');
}