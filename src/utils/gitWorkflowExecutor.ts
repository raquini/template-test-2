import { Id } from '../../convex/_generated/dataModel';

export interface GitWorkflowTask {
  _id: Id<'tasks'>;
  taskId: string;
  title: string;
  priority: string;
}

export interface GitWorkflowResult {
  success: boolean;
  taskId: string;
  message: string;
  branch?: string;
  version?: string;
  error?: string;
}

export function generateGitCommands(task: GitWorkflowTask): string[] {
  const taskType = task.taskId.split('-')[1].toLowerCase();
  const category = taskType === 'mvp' ? 'mvp' : 
                   taskType === 'fix' ? 'fix' :
                   taskType === 'feature' ? 'feature' :
                   'task';
  
  const slugifiedTitle = task.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 50);
  
  const branchName = `feature/${category}/${task.taskId.toLowerCase()}-${slugifiedTitle}`;
  
  const commitType = getCommitType(task.taskId);
  const commitScope = getCommitScope(task.taskId);
  
  const commands = [
    'git checkout main',
    'git pull origin main',
    `git checkout -b ${branchName}`,
    'git add -A',
    `git commit -m "${commitType}(${commitScope}): ${task.title}\n\nTask: ${task.taskId}\nPriority: ${task.priority}\n\n🤖 Generated with Claude Code\nCo-Authored-By: Claude <noreply@anthropic.com>"`,
    `git push -u origin ${branchName}`,
  ];
  
  return commands;
}

function getCommitType(taskId: string): string {
  const taskType = taskId.split('-')[1].toLowerCase();
  
  if (taskType === 'fix' || taskType === 'bugfix') return 'fix';
  if (taskType === 'mvp' || taskType === 'feature') return 'feat';
  if (taskType === 'enhancement') return 'enhance';
  if (taskType === 'docs') return 'docs';
  if (taskType === 'test') return 'test';
  if (taskType === 'chore') return 'chore';
  
  return 'feat';
}

function getCommitScope(taskId: string): string {
  const taskType = taskId.split('-')[1].toLowerCase();
  
  if (taskType === 'fix' || taskType === 'bugfix') return 'bugfix';
  if (taskType === 'mvp') return 'mvp';
  if (taskType === 'feature') return 'feature';
  if (taskType === 'enhancement') return 'enhancement';
  
  return taskType;
}

export function calculateVersion(currentVersion: string, taskId: string): string {
  const [major, minor, patch] = currentVersion.split('.').map(Number);
  
  if (taskId.includes('BREAKING')) {
    return `${major + 1}.0.0`;
  } else if (taskId.includes('MVP') || taskId.includes('FEATURE')) {
    return `${major}.${minor + 1}.0`;
  } else {
    return `${major}.${minor}.${patch + 1}`;
  }
}

export function generateBashScript(task: GitWorkflowTask, version: string): string {
  const commands = generateGitCommands(task);
  const branchName = commands[2].split(' ')[2];
  
  const script = `#!/bin/bash
set -e

echo "🚀 Starting Git workflow for ${task.taskId}"
echo "================================================"

# Execute Git commands
${commands.map(cmd => `echo "➤ ${cmd}"\n${cmd}`).join('\n')}

# Create version tag
echo "➤ Creating version tag v${version}"
git tag -a v${version} -m "Release v${version} - ${task.taskId}: ${task.title}"
git push origin v${version}

echo ""
echo "✅ Git workflow completed successfully!"
echo "Branch: ${branchName}"
echo "Version: v${version}"
echo ""
echo "Next steps:"
echo "1. Create a Pull Request on GitHub"
echo "2. Review and merge the changes"
echo "3. Task will be automatically moved to 'done' column"
`;

  return script;
}