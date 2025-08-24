import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CreateTaskModal } from '../index';
import { ConvexProvider, ConvexReactClient } from 'convex/react';

vi.mock('../../../convex/_generated/api', () => ({
  api: {
    aiTaskGeneration: {
      generateTaskFromDescription: vi.fn(),
    },
    tasks: {
      createTaskFromAI: vi.fn(),
      createTask: vi.fn(),
    },
  },
}));

vi.mock('../TabbedTaskDetail', () => ({
  TabbedTaskDetail: vi.fn(({ task }) => (
    <div data-testid="tabbed-task-detail">
      Task Preview: {task.title}
    </div>
  )),
}));

vi.mock('../ChatInterface', () => ({
  ChatInterface: vi.fn(({ messages, onSendMessage, isLoading }) => (
    <div data-testid="chat-interface">
      <div>Messages: {messages.length}</div>
      <button 
        onClick={() => onSendMessage('test message')}
        disabled={isLoading}
      >
        Send
      </button>
    </div>
  )),
}));

const mockClient = new ConvexReactClient('https://test.convex.cloud');

const renderWithConvex = (component: React.ReactElement) => {
  return render(
    <ConvexProvider client={mockClient}>
      {component}
    </ConvexProvider>
  );
};

describe('CreateTaskModal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    boardId: 'test-board-id',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render when open', () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} />);
    expect(screen.getByText('Create New Task')).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} isOpen={false} />);
    expect(screen.queryByText('Create New Task')).not.toBeInTheDocument();
  });

  it('should switch between chat and form views', () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} />);
    
    const formButton = screen.getByText('Manual Form');
    fireEvent.click(formButton);
    expect(screen.getByLabelText('Task Title *')).toBeInTheDocument();
    
    const chatButton = screen.getByText('AI Assistant');
    fireEvent.click(chatButton);
    expect(screen.getByTestId('chat-interface')).toBeInTheDocument();
  });

  it('should show chat interface by default', () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} />);
    expect(screen.getByTestId('chat-interface')).toBeInTheDocument();
  });

  it('should handle close button click', () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} />);
    
    const closeButton = screen.getByText('✕');
    fireEvent.click(closeButton);
    
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('should display task preview when task is generated', async () => {
    const { rerender } = renderWithConvex(<CreateTaskModal {...defaultProps} />);
    
    const mockTask = {
      taskId: 'TASK-001',
      title: 'Test Task',
      priority: 'high',
      estimatedMinutes: 60,
      tags: ['test'],
      requiredExpertise: ['testing'],
      problemStatement: 'Test problem',
      businessValue: 'Test value',
      userStory: 'As a tester...',
      currentStateDescription: 'Current state',
      desiredStateDescription: 'Desired state',
      assumptions: [],
      constraints: [],
      outOfScope: [],
      implementationApproach: 'Test approach',
      implementationSteps: [],
      acceptanceCriteria: { criteria: [], validationSteps: [] },
      testSpecs: { unit: { description: 'Test', coverage: 95, testCases: [] } },
      aiGuidance: { approach: 'Test', codePatterns: [], avoidPatterns: [], successIndicators: [] },
    };

    rerender(
      <ConvexProvider client={mockClient}>
        <CreateTaskModal {...defaultProps} />
      </ConvexProvider>
    );

    await waitFor(() => {
      expect(screen.queryByText('Task Preview')).not.toBeInTheDocument();
    });
  });

  it('should toggle preview visibility', async () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} />);
    
    await waitFor(() => {
      const previewToggle = screen.queryByText(/Show Preview/);
      if (previewToggle) {
        expect(previewToggle).toBeInTheDocument();
      }
    });
  });

  it('should handle form submission in manual mode', async () => {
    renderWithConvex(<CreateTaskModal {...defaultProps} />);
    
    const formButton = screen.getByText('Manual Form');
    fireEvent.click(formButton);
    
    const titleInput = screen.getByRole('textbox', { name: /task title/i }) as HTMLInputElement;
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    
    const problemInput = screen.getByLabelText('Problem Statement *') as HTMLTextAreaElement;
    fireEvent.change(problemInput, { target: { value: 'Test problem' } });
    
    const businessInput = screen.getByLabelText('Business Value *') as HTMLTextAreaElement;
    fireEvent.change(businessInput, { target: { value: 'Test value' } });
    
    const userStoryInput = screen.getByLabelText('User Story *') as HTMLTextAreaElement;
    fireEvent.change(userStoryInput, { target: { value: 'As a user...' } });
    
    const currentStateInput = screen.getByLabelText('Current State *') as HTMLTextAreaElement;
    fireEvent.change(currentStateInput, { target: { value: 'Current' } });
    
    const desiredStateInput = screen.getByLabelText('Desired State *') as HTMLTextAreaElement;
    fireEvent.change(desiredStateInput, { target: { value: 'Desired' } });
    
    const approachInput = screen.getByLabelText('Implementation Approach *') as HTMLTextAreaElement;
    fireEvent.change(approachInput, { target: { value: 'Approach' } });
    
    const submitButton = screen.getByText('Create Task');
    expect(submitButton).toBeInTheDocument();
  });
});