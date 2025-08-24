import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export class GitOperationError extends Error {
  constructor(
    message: string,
    public command: string,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'GitOperationError';
  }
}

export async function executeGitCommand(command: string): Promise<string> {
  try {
    const fullCommand = `git ${command}`;
    const { stdout, stderr } = await execAsync(fullCommand);
    
    if (stderr && !stderr.includes('warning:')) {
      console.warn(`Git command stderr: ${stderr}`);
    }
    
    return stdout.trim();
  } catch (error) {
    throw new GitOperationError(
      `Failed to execute git command: ${command}`,
      command,
      error as Error
    );
  }
}

function generateBranchName(taskId: string, title: string): string {
  const taskType = taskId.split('-')[1].toLowerCase();
  const category = taskType === 'mvp' ? 'mvp' : 
                   taskType === 'fix' ? 'fix' :
                   taskType === 'feature' ? 'feature' :
                   taskType === 'enhancement' ? 'enhancement' :
                   'task';
  
  const slugifiedTitle = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 50);
  
  const taskIdLower = taskId.toLowerCase();
  return `feature/${category}/${taskIdLower}-${slugifiedTitle}`;
}

export async function createBranch(taskId: string, title: string): Promise<string> {
  const branchName = generateBranchName(taskId, title);
  
  await executeGitCommand('checkout main');
  await executeGitCommand('pull origin main');
  await executeGitCommand(`checkout -b ${branchName}`);
  
  return branchName;
}

function getCommitType(taskId: string): string {
  const taskType = taskId.split('-')[1].toLowerCase();
  
  if (taskType === 'fix' || taskType === 'bugfix' || taskType === 'hotfix') {
    return 'fix';
  } else if (taskType === 'mvp' || taskType === 'feature') {
    return 'feat';
  } else if (taskType === 'enhancement') {
    return 'enhance';
  } else if (taskType === 'docs') {
    return 'docs';
  } else if (taskType === 'test') {
    return 'test';
  } else if (taskType === 'chore') {
    return 'chore';
  }
  
  return 'feat';
}

function getCommitScope(taskId: string): string {
  const taskType = taskId.split('-')[1].toLowerCase();
  
  if (taskType === 'fix' || taskType === 'bugfix' || taskType === 'hotfix') {
    return 'bugfix';
  } else if (taskType === 'mvp') {
    return 'mvp';
  } else if (taskType === 'feature') {
    return 'feature';
  } else if (taskType === 'enhancement') {
    return 'enhancement';
  }
  
  return taskType;
}

export async function commitChanges(
  taskId: string, 
  title: string, 
  priority: string
): Promise<void> {
  await executeGitCommand('add -A');
  
  const commitType = getCommitType(taskId);
  const commitScope = getCommitScope(taskId);
  const escapedTitle = title.replace(/"/g, '\\"');
  
  const commitMessage = `${commitType}(${commitScope}): ${escapedTitle}

Task: ${taskId}
Priority: ${priority}

Automated commit for task completion workflow`;
  
  const commitCommand = `commit -m "${commitMessage}"`;
  await executeGitCommand(commitCommand);
}

export async function mergeBranch(branchName: string): Promise<void> {
  await executeGitCommand('checkout main');
  await executeGitCommand('pull origin main');
  await executeGitCommand(`merge --no-ff ${branchName}`);
  await executeGitCommand('push origin main');
}

export async function createTag(taskId: string, version: string): Promise<void> {
  const tagName = `v${version}`;
  const tagMessage = `Release for ${taskId}

Automated tag creation for task completion`;
  
  await executeGitCommand(`tag -a ${tagName} -m "${tagMessage}"`);
  await executeGitCommand(`push origin ${tagName}`);
}

export async function rollbackOperation(
  branchName?: string,
  previousCommit?: string
): Promise<void> {
  try {
    await executeGitCommand('checkout main');
    
    if (previousCommit) {
      await executeGitCommand(`reset --hard ${previousCommit}`);
    }
    
    if (branchName) {
      try {
        await executeGitCommand(`branch -D ${branchName}`);
      } catch (error) {
        console.warn(`Failed to delete branch ${branchName}:`, error);
      }
    }
  } catch (error) {
    console.error('Rollback operation failed:', error);
    throw new GitOperationError(
      'Failed to rollback git operations',
      'rollback',
      error as Error
    );
  }
}

export interface GitWorkflowResult {
  success: boolean;
  branchName?: string;
  commitHash?: string;
  tagName?: string;
  error?: string;
}

export async function executeGitWorkflow(
  taskId: string,
  title: string,
  priority: string,
  version: string
): Promise<GitWorkflowResult> {
  let branchName: string | undefined;
  let previousCommit: string | undefined;
  
  try {
    previousCommit = await executeGitCommand('rev-parse HEAD');
    
    branchName = await createBranch(taskId, title);
    
    await commitChanges(taskId, title, priority);
    
    const commitHash = await executeGitCommand('rev-parse HEAD');
    
    await executeGitCommand(`push -u origin ${branchName}`);
    
    await mergeBranch(branchName);
    
    const tagName = `v${version}`;
    await createTag(taskId, version);
    
    await executeGitCommand(`branch -d ${branchName}`);
    await executeGitCommand(`push origin --delete ${branchName}`);
    
    return {
      success: true,
      branchName,
      commitHash,
      tagName
    };
  } catch (error) {
    console.error('Git workflow failed:', error);
    
    if (branchName || previousCommit) {
      try {
        await rollbackOperation(branchName, previousCommit);
      } catch (rollbackError) {
        console.error('Rollback also failed:', rollbackError);
      }
    }
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}