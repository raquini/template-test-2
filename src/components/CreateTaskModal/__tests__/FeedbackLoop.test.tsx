import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CreateTaskModal } from '../index';

const mockGenerateTask = vi.fn();
const mockRefineTask = vi.fn();
const mockCreateTask = vi.fn();

const actionMap = new Map();

vi.mock('convex/react', () => ({
  ConvexProvider: ({ children }: { children: React.ReactNode }) => children,
  useAction: (action: any) => {
    if (!actionMap.has(action)) {
      if (actionMap.size === 0) {
        actionMap.set(action, mockGenerateTask);
      } else {
        actionMap.set(action, mockRefineTask);
      }
    }
    return actionMap.get(action);
  },
  useMutation: () => mockCreateTask,
}));

vi.mock('../../../../convex/_generated/api', () => ({
  api: {
    aiTaskGeneration: {
      generateTaskFromDescription: { _name: 'generateTaskFromDescription' },
      refineTaskWithFeedback: { _name: 'refineTaskWithFeedback' },
    },
    tasks: {
      createTaskFromAI: {},
    },
  },
}));

vi.mock('../../TabbedTaskDetail', () => ({
  TabbedTaskDetail: ({ task }: any) => (
    <div data-testid="task-preview">{task.title}</div>
  ),
}));

describe('CreateTaskModal Feedback Loop', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    boardId: 'test-board-id',
    defaultColumn: 'new_task',
  };

  beforeEach(() => {
    vi.clearAllMocks();
    actionMap.clear();
  });

  it('should maintain conversation context after task generation', async () => {
    const initialTask = {
      taskId: 'TASK-TEST-001',
      title: 'Initial Task Title',
      priority: 'medium',
      estimatedMinutes: 60,
      problemStatement: 'Initial problem',
      businessValue: 'Initial value',
      userStory: 'Initial story',
      currentStateDescription: 'Current state',
      desiredStateDescription: 'Desired state',
      assumptions: [],
      constraints: [],
      outOfScope: [],
      implementationApproach: 'Initial approach',
      implementationSteps: [],
      testSpecs: { unit: { coverage: 95 } },
      acceptanceCriteria: { criteria: [] },
      aiGuidance: {},
      tags: [],
      requiredExpertise: [],
    };

    mockGenerateTask.mockResolvedValueOnce({
      success: true,
      task: initialTask,
    });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    const sendButton = screen.getByRole('button', { name: /send/i });
    
    fireEvent.change(input, { target: { value: 'Create a login form' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(screen.getByTestId('task-preview')).toHaveTextContent('Initial Task Title');
    });
    
    expect(screen.getByText(/Create a login form/)).toBeInTheDocument();
    expect(screen.getByText(/generated a task/i)).toBeInTheDocument();
  });

  it('should handle feedback for task refinement', async () => {
    const initialTask = {
      taskId: 'TASK-TEST-001',
      title: 'Initial Task',
      priority: 'medium',
      estimatedMinutes: 60,
      tags: [],
      requiredExpertise: [],
    };
    
    const refinedTask = {
      ...initialTask,
      title: 'Refined Task Title',
      priority: 'high',
      estimatedMinutes: 120,
    };

    mockGenerateTask.mockResolvedValueOnce({
      success: true,
      task: initialTask,
    });
    
    mockRefineTask.mockResolvedValueOnce({
      success: true,
      task: refinedTask,
    });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    const sendButton = screen.getByRole('button', { name: /send/i });
    
    fireEvent.change(input, { target: { value: 'Create initial task' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(screen.getByTestId('task-preview')).toBeInTheDocument();
    });
    
    fireEvent.change(input, { target: { value: 'Make it higher priority and increase time estimate' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(mockRefineTask).toHaveBeenCalledWith({
        originalTask: initialTask,
        userFeedback: 'Make it higher priority and increase time estimate',
      });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('task-preview')).toHaveTextContent('Refined Task Title');
    });
  });

  it('should preserve task history during iterations', async () => {
    const version1 = { taskId: 'TASK-001', title: 'Version 1' };
    const version2 = { ...version1, title: 'Version 2' };
    const version3 = { ...version2, title: 'Version 3' };

    mockGenerateTask.mockResolvedValueOnce({ success: true, task: version1 });
    mockRefineTask
      .mockResolvedValueOnce({ success: true, task: version2 })
      .mockResolvedValueOnce({ success: true, task: version3 });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    const sendButton = screen.getByRole('button', { name: /send/i });
    
    fireEvent.change(input, { target: { value: 'Initial request' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => expect(screen.getByTestId('task-preview')).toHaveTextContent('Version 1'));
    
    fireEvent.change(input, { target: { value: 'First refinement' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => expect(screen.getByTestId('task-preview')).toHaveTextContent('Version 2'));
    
    fireEvent.change(input, { target: { value: 'Second refinement' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => expect(screen.getByTestId('task-preview')).toHaveTextContent('Version 3'));
    
    const historyButton = screen.getByRole('button', { name: /view history/i });
    expect(historyButton).toBeInTheDocument();
  });

  it('should show feedback suggestions when task is generated', async () => {
    mockGenerateTask.mockResolvedValueOnce({
      success: true,
      task: { taskId: 'TEST-001', title: 'Test Task' },
    });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    fireEvent.change(input, { target: { value: 'Create a task' } });
    fireEvent.click(screen.getByRole('button', { name: /send/i }));
    
    await waitFor(() => {
      const suggestions = screen.getByTestId('feedback-suggestions');
      expect(suggestions).toBeInTheDocument();
      expect(screen.getByText(/adjust priority/i)).toBeInTheDocument();
      expect(screen.getByText(/change time estimate/i)).toBeInTheDocument();
      expect(screen.getByText(/add more details/i)).toBeInTheDocument();
    });
  });

  it('should handle refinement errors gracefully', async () => {
    const initialTask = { taskId: 'TEST-001', title: 'Test Task' };
    
    mockGenerateTask.mockResolvedValueOnce({
      success: true,
      task: initialTask,
    });
    
    mockRefineTask.mockResolvedValueOnce({
      success: false,
      error: 'Failed to refine task',
      task: initialTask,
    });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    const sendButton = screen.getByRole('button', { name: /send/i });
    
    fireEvent.change(input, { target: { value: 'Create task' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => expect(screen.getByTestId('task-preview')).toHaveTextContent('Test Task'));
    
    fireEvent.change(input, { target: { value: 'Refine the task' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Failed to refine task/)).toBeInTheDocument();
      expect(screen.getByTestId('task-preview')).toHaveTextContent('Test Task');
    });
  });

  it('should reset task history when clearing', async () => {
    mockGenerateTask.mockResolvedValueOnce({
      success: true,
      task: { taskId: 'TEST-001', title: 'Test Task' },
    });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    fireEvent.change(input, { target: { value: 'Create task' } });
    fireEvent.click(screen.getByRole('button', { name: /send/i }));
    
    await waitFor(() => expect(screen.getByTestId('task-preview')).toHaveTextContent('Test Task'));
    
    const clearButton = screen.getByRole('button', { name: /clear/i });
    fireEvent.click(clearButton);
    
    await waitFor(() => {
      expect(screen.queryByTestId('task-preview')).not.toBeInTheDocument();
      expect(screen.queryByTestId('task-history')).not.toBeInTheDocument();
    });
  });

  it('should differentiate between initial generation and feedback', async () => {
    mockGenerateTask.mockResolvedValueOnce({
      success: true,
      task: { taskId: 'TEST-001', title: 'Initial Task' },
    });

    render(<CreateTaskModal {...defaultProps} />);
    
    const input = screen.getByPlaceholderText(/describe the task/i);
    const sendButton = screen.getByRole('button', { name: /send/i });
    
    fireEvent.change(input, { target: { value: 'Create a new feature' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => expect(mockGenerateTask).toHaveBeenCalled());
    
    fireEvent.change(input, { target: { value: 'Make it more detailed' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(mockRefineTask).toHaveBeenCalled();
      expect(mockGenerateTask).toHaveBeenCalledTimes(1);
    });
  });
});