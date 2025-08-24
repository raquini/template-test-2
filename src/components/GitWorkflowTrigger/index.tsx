import { FC, useState } from 'react';
import { useQuery, useMutation, useAction } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';
import { 
  generateGitCommands, 
  generateBashScript, 
  calculateVersion,
  GitWorkflowTask 
} from '../../utils/gitWorkflowExecutor';
import { Button } from "../../lib/ui-lib";

interface GitWorkflowTriggerProps {
  boardId: Id<'boards'>;
}

export const GitWorkflowTrigger: FC<GitWorkflowTriggerProps> = ({ boardId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<GitWorkflowTask | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [useAutomation, setUseAutomation] = useState(true);
  
  const tasks = useQuery(api.tasks.getTasksByBoard, { boardId });
  const completeGitWorkflow = useMutation(api.gitIntegration.completeGitWorkflow);
  const executeGitHubWorkflow = useAction(api.gitIntegration.executeGitHubWorkflow);
  
  const approvedTasks = tasks?.filter(task => task.column === 'human_approved') || [];
  
  const handleSelectTask = (task: any) => {
    setSelectedTask({
      _id: task._id,
      taskId: task.taskId,
      title: task.title,
      priority: task.priority
    });
    setShowCommands(true);
  };
  
  const handleCopyScript = () => {
    if (selectedTask) {
      const version = calculateVersion('0.1.0', selectedTask.taskId);
      const script = generateBashScript(selectedTask, version);
      navigator.clipboard.writeText(script);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    }
  };
  
  const handleCopyCommands = () => {
    if (selectedTask) {
      const commands = generateGitCommands(selectedTask);
      navigator.clipboard.writeText(commands.join('\n'));
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    }
  };
  
  const handleMarkComplete = async () => {
    if (!selectedTask) return;
    
    setIsProcessing(true);
    try {
      if (useAutomation) {
        const result = await executeGitHubWorkflow({
          taskId: selectedTask._id
        });
        
        if (result.success) {
          alert(`✅ GitHub workflow completed!\n\nBranch: ${result.branchName}\nVersion: ${result.version}${result.prUrl ? `\nPR: ${result.prUrl}` : ''}`);
        }
      } else {
        const version = calculateVersion('0.1.0', selectedTask.taskId);
        await completeGitWorkflow({
          taskId: selectedTask._id,
          success: true,
          gitIntegration: {
            branch: `feature/${selectedTask.taskId.toLowerCase()}`,
            version
          }
        });
      }
      
      setSelectedTask(null);
      setShowCommands(false);
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to complete workflow:', error);
      alert(`❌ Workflow failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsProcessing(false);
    }
  };
  
  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        variant={approvedTasks.length > 0 ? "default" : "secondary"}
        className={`
          px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2
          ${approvedTasks.length > 0
            ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }
        `}
        disabled={approvedTasks.length === 0}
      >
        🚀 Git Workflow
        {approvedTasks.length > 0 && (
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
            {approvedTasks.length}
          </span>
        )}
      </Button>
    );
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <h2 className="text-2xl font-bold">Git Workflow Executor</h2>
          <p className="text-sm opacity-90 mt-1">
            Execute Git operations for approved tasks
          </p>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {!showCommands ? (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Select a task to process ({approvedTasks.length} available)
              </h3>
              
              {approvedTasks.length === 0 ? (
                <p className="text-gray-500">No tasks in human_approved column</p>
              ) : (
                <div className="space-y-3">
                  {approvedTasks.map(task => (
                    <div
                      key={task._id}
                      className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => handleSelectTask(task)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm text-blue-600">
                              {task.taskId}
                            </span>
                            <span className={`
                              px-2 py-0.5 text-xs rounded-full
                              ${task.priority === 'critical' ? 'bg-red-100 text-red-700' :
                                task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                                task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-green-100 text-green-700'}
                            `}>
                              {task.priority}
                            </span>
                          </div>
                          <p className="font-medium mt-1">{task.title}</p>
                        </div>
                        <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                          Select →
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900">Selected Task</h3>
                <p className="text-sm text-blue-700 mt-1">
                  {selectedTask?.taskId}: {selectedTask?.title}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="useAutomation"
                    checked={useAutomation}
                    onChange={(e) => setUseAutomation(e.target.checked)}
                    className="rounded"
                  />
                  <label htmlFor="useAutomation" className="text-sm text-blue-800">
                    Use GitHub API automation (creates branch, commits, and PR automatically)
                  </label>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center justify-between">
                    Git Commands to Execute
                    <Button
                      onClick={handleCopyCommands}
                      variant="outline"
                      className="text-sm px-3 py-1"
                    >
                      {copiedScript ? '✓ Copied!' : '📋 Copy Commands'}
                    </Button>
                  </h4>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    {generateGitCommands(selectedTask!).map((cmd, idx) => (
                      <div key={idx} className="mb-2">
                        <span className="text-gray-500">$</span> {cmd}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 flex items-center justify-between">
                    Or Use This Bash Script
                    <Button
                      onClick={handleCopyScript}
                      variant="outline"
                      className="text-sm px-3 py-1"
                    >
                      {copiedScript ? '✓ Copied!' : '📋 Copy Script'}
                    </Button>
                  </h4>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">
                      Save this as <code className="bg-white px-2 py-0.5 rounded">git-workflow.sh</code> and run:
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm">
                      chmod +x git-workflow.sh && ./git-workflow.sh
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-semibold text-yellow-900 mb-2">
                    ⚠️ Important Instructions
                  </h4>
                  <ol className="text-sm text-yellow-800 space-y-1 list-decimal list-inside">
                    <li>Execute the commands in your terminal</li>
                    <li>Create a Pull Request on GitHub</li>
                    <li>After merging, click "Mark as Complete" below</li>
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-6 border-t bg-gray-50 flex justify-between">
          {showCommands ? (
            <>
              <Button
                onClick={() => {
                  setShowCommands(false);
                  setSelectedTask(null);
                }}
                variant="outline"
                className="px-4 py-2"
              >
                ← Back
              </Button>
              <Button
                onClick={handleMarkComplete}
                disabled={isProcessing}
                variant="default"
                className="px-6 py-2 bg-green-600 text-white hover:bg-green-700"
              >
                {isProcessing ? 'Processing...' : useAutomation ? '🚀 Execute Automated Workflow' : '✓ Mark as Complete (After Git Push)'}
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => setIsOpen(false)}
                variant="outline"
                className="px-4 py-2"
              >
                Cancel
              </Button>
              {selectedTask && (
                <Button
                  onClick={() => setShowCommands(true)}
                  variant="default"
                  className="px-6 py-2"
                >
                  Continue →
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};