import { FC, useState, useEffect } from 'react';
import { CreateTaskModalProps } from './types';
import { Id } from '../../../convex/_generated/dataModel';
import { ChatInterface, Message } from '../ChatInterface';
import { useAction, useMutation, useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { TabbedTaskDetail } from '../TabbedTaskDetail';
import { TASK_GENERATION_CONTEXT } from '../../constants/taskGenerationContext';
import { Button } from "../../lib/ui-lib";

export const CreateTaskModal: FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  boardId,
  defaultColumn = 'new_task',
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [generatedTask, setGeneratedTask] = useState<any | null>(null);
  const [taskHistory, setTaskHistory] = useState<any[]>([]);
  const [showPreview, setShowPreview] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [contextInitialized, setContextInitialized] = useState(false);

  const generateTaskAction = useAction(api.aiTaskGeneration.generateTaskFromDescription);
  const refineTaskAction = useAction(api.aiTaskGeneration.refineTaskWithFeedback);
  const createTaskFromAIMutation = useMutation(api.tasks.createTaskFromAI);
  const nextTaskNumber = useQuery(api.taskCounter.getNextTaskNumber);

  useEffect(() => {
    if (isOpen && !contextInitialized && nextTaskNumber) {
      const welcomeMessage: Message = {
        id: 'welcome',
        sender: 'ai',
        content: `Welcome! I'm here to help you create well-defined tasks. I understand your system's architecture and can help you generate tasks that are clear, actionable, and testable.

**Your next task will be numbered: ${nextTaskNumber}**

**Examples of what you can ask:**
- "Add dark mode toggle to settings" → ${nextTaskNumber}-dark-mode
- "Fix login form validation error" → ${nextTaskNumber}-fix-login
- "Improve dashboard loading performance" → ${nextTaskNumber}-performance
- "Create export functionality for reports" → ${nextTaskNumber}-export-reports

Just describe what you need, and I'll create a complete task specification!`,
        timestamp: Date.now(),
      };
      setMessages([welcomeMessage]);
      setContextInitialized(true);
    }
  }, [isOpen, contextInitialized, nextTaskNumber]);

  const handleSendMessage = async (message: string): Promise<void> => {
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: message,
      timestamp: Date.now(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsAiLoading(true);
    
    try {
      const isRefinement = generatedTask !== null;
      let result;

      if (isRefinement) {
        result = await refineTaskAction({
          originalTask: generatedTask,
          userFeedback: message,
          nextTaskNumber: nextTaskNumber,
        });
      } else {
        result = await generateTaskAction({
          userDescription: message,
          boardId: boardId as Id<'boards'>,
          nextTaskNumber: nextTaskNumber,
        });
      }

      if (result.success && result.task) {
        if (generatedTask) {
          setTaskHistory(prev => [...prev, generatedTask]);
        }
        setGeneratedTask(result.task);
        
        const responseMessage = isRefinement
          ? `I've refined the task based on your feedback:\n\n**${result.task.title}**\n\nPriority: ${result.task.priority}\nEstimated time: ${result.task.estimatedMinutes} minutes\n\nThe task has been updated. You can continue to provide feedback or click "Create Task" to save it.`
          : `Great! I've generated a task based on your description:\n\n**${result.task.title}**\n\nPriority: ${result.task.priority}\nEstimated time: ${result.task.estimatedMinutes} minutes\n\nYou can review the task details in the preview panel. Click "Create Task" to add it to the board, or describe changes you'd like me to make.`;
        
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          content: responseMessage,
          timestamp: Date.now(),
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          content: `I encountered an error ${isRefinement ? 'refining' : 'generating'} the task: ${result.error || 'Unknown error'}. Please try again or provide more details.`,
          timestamp: Date.now(),
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: `Sorry, I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleCreateTask = async (): Promise<void> => {
    if (!generatedTask) return;
    
    try {
      await createTaskFromAIMutation({
        boardId: boardId as Id<'boards'>,
        task: {
          metadata: {
            taskId: generatedTask.taskId,
            version: generatedTask.version || '1.0.0',
            parentTaskId: undefined,
            title: generatedTask.title,
            epic: undefined,
            priority: generatedTask.priority,
            column: defaultColumn,
            estimatedMinutes: generatedTask.estimatedMinutes,
            actualMinutes: undefined,
            tags: generatedTask.tags,
            requiredExpertise: generatedTask.requiredExpertise,
            assignedTo: undefined,
          },
          context: {
            problemStatement: generatedTask.problemStatement,
            businessValue: generatedTask.businessValue,
            userStory: generatedTask.userStory,
            currentStateDescription: generatedTask.currentStateDescription,
            desiredStateDescription: generatedTask.desiredStateDescription,
            assumptions: generatedTask.assumptions,
            constraints: generatedTask.constraints,
            outOfScope: generatedTask.outOfScope,
          },
          implementation: {
            approach: generatedTask.implementationApproach,
            steps: generatedTask.implementationSteps,
          },
          testing: generatedTask.testSpecs,
          acceptance: generatedTask.acceptanceCriteria,
          aiGuidance: generatedTask.aiGuidance,
          instructionReferences: undefined,
          executionLog: undefined,
        },
        createdBy: 'ai-assistant',
      });
      
      const successMessage: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'ai',
        content: '✅ Task created successfully!',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, successMessage]);
      
      setTimeout(() => {
        onClose();
        setMessages([]);
        setGeneratedTask(null);
      }, 1500);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: `Failed to create task: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleClearTask = (): void => {
    setGeneratedTask(null);
    setTaskHistory([]);
    const clearMessage: Message = {
      id: Date.now().toString(),
      sender: 'ai',
      content: 'Task preview cleared. Feel free to describe a new task or modify your requirements.',
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, clearMessage]);
  };

  const handleViewPreviousVersion = (index: number): void => {
    const previousVersion = taskHistory[index];
    if (previousVersion) {
      setTaskHistory(prev => [...prev.slice(0, index), generatedTask, ...prev.slice(index + 1)]);
      setGeneratedTask(previousVersion);
      const message: Message = {
        id: Date.now().toString(),
        sender: 'ai',
        content: `Restored previous version: **${previousVersion.title}**`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, message]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-6xl w-full h-[85vh] flex flex-col">
        <div className="bg-white border-b px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Create New Task with AI</h2>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden p-4">
          <div className="flex flex-col lg:flex-row gap-4 h-full">
            <div className={`${generatedTask && showPreview ? 'lg:w-1/2' : 'w-full'} min-h-0 flex flex-col gap-3`}>
              <div className="flex-1 min-h-0">
                <ChatInterface
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  isLoading={isAiLoading}
                />
              </div>
              
              {generatedTask && (
                <div data-testid="feedback-suggestions" className="bg-gray-50 rounded-lg p-3 space-y-2">
                  <p className="text-sm font-medium text-gray-700">Suggested refinements:</p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => handleSendMessage('Adjust the priority level')}
                      variant="outline"
                      size="sm"
                      className="px-3 py-1 text-xs rounded-full"
                      disabled={isAiLoading}
                    >
                      Adjust priority
                    </Button>
                    <Button
                      onClick={() => handleSendMessage('Change the time estimate')}
                      variant="outline"
                      size="sm"
                      className="px-3 py-1 text-xs rounded-full"
                      disabled={isAiLoading}
                    >
                      Change time estimate
                    </Button>
                    <Button
                      onClick={() => handleSendMessage('Add more implementation details')}
                      variant="outline"
                      size="sm"
                      className="px-3 py-1 text-xs rounded-full"
                      disabled={isAiLoading}
                    >
                      Add more details
                    </Button>
                    <Button
                      onClick={() => handleSendMessage('Modify the acceptance criteria')}
                      variant="outline"
                      size="sm"
                      className="px-3 py-1 text-xs rounded-full"
                      disabled={isAiLoading}
                    >
                      Update criteria
                    </Button>
                  </div>
                </div>
              )}
            </div>
            
            {generatedTask && showPreview && (
              <div className="lg:w-1/2 border-l pl-4 flex flex-col min-h-0">
                <h3 className="text-lg font-semibold mb-4 flex-shrink-0">Task Preview</h3>
                <div className="flex-1 overflow-auto min-h-0">
                  <TabbedTaskDetail task={{
                    _id: 'preview',
                    _creationTime: Date.now(),
                    boardId: boardId as Id<'boards'>,
                    column: defaultColumn,
                    position: 0,
                    ...generatedTask,
                    createdAt: Date.now(),
                    lastModifiedAt: Date.now(),
                    status: 'active',
                  }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {generatedTask && (
          <div className="flex-shrink-0 border-t bg-gray-50 px-6 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  variant="ghost"
                  size="sm"
                  className="text-sm text-blue-600 hover:text-blue-700 whitespace-nowrap"
                >
                  {showPreview ? '← Hide Preview' : 'Show Preview →'}
                </Button>
                {taskHistory.length > 0 && (
                  <Button
                    type="button"
                    onClick={() => setShowHistory(!showHistory)}
                    variant="ghost"
                    size="sm"
                    className="text-sm text-blue-600 hover:text-blue-700 whitespace-nowrap"
                  >
                    View History ({taskHistory.length})
                  </Button>
                )}
              </div>
              <div className="flex gap-2 justify-end">
                <Button
                  type="button"
                  onClick={handleClearTask}
                  variant="outline"
                >
                  Clear
                </Button>
                <Button
                  type="button"
                  onClick={handleCreateTask}
                  variant="default"
                >
                  Create Task
                </Button>
              </div>
            </div>
          </div>
        )}
        
        {showHistory && taskHistory.length > 0 && (
          <div data-testid="task-history" className="absolute top-20 right-4 bg-white rounded-lg shadow-lg p-4 w-80 max-h-96 overflow-y-auto z-10">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-gray-900">Task History</h4>
              <Button
                onClick={() => setShowHistory(false)}
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </div>
            <div className="space-y-2">
              {taskHistory.map((task, index) => (
                <div key={index} className="p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100"
                     onClick={() => handleViewPreviousVersion(index)}>
                  <p className="text-sm font-medium">{task.title}</p>
                  <p className="text-xs text-gray-600">Version {index + 1}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};