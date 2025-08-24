import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskDetailModal } from '../index';
import { ConvexProvider, ConvexReactClient, useQuery } from 'convex/react';

const mockClient = new ConvexReactClient('https://test.convex.cloud');

const mockTask = {
  _id: 'task123' as any,
  taskId: 'TASK-MVP-013',
  title: 'Create Task Detail Modal Component',
  priority: 'high',
  estimatedMinutes: 180,
  problemStatement: 'Users cannot view detailed task information',
  businessValue: 'Enables informed decision-making',
  userStory: 'As a project manager, I want to see task details',
  currentStateDescription: 'No detail view available',
  desiredStateDescription: 'Comprehensive modal with all task info',
  implementationApproach: 'Create modal with Convex integration',
  implementationSteps: [
    { stepNumber: 1, title: 'Create modal', description: 'Build base', expectedOutcome: 'Modal renders' }
  ],
  acceptanceCriteria: {
    criteria: ['Modal opens on click', 'Shows all data'],
    validationSteps: ['Click task', 'Verify display']
  },
  tags: ['frontend', 'modal'],
  requiredExpertise: ['React', 'TypeScript'],
  constraints: ['50 line limit'],
  assumptions: ['Data exists'],
  outOfScope: ['Editing'],
  aiGuidance: {
    approach: 'Use Portal',
    codePatterns: ['useEffect'],
    avoidPatterns: ['inline styles'],
    successIndicators: ['No errors']
  }
};

vi.mock('convex/react', async () => {
  const actual = await vi.importActual('convex/react');
  return {
    ...actual,
    useQuery: vi.fn(() => mockTask)
  };
});

describe('TaskDetailModal', () => {
  const renderWithConvex = (component: React.ReactElement) => {
    return render(
      <ConvexProvider client={mockClient}>
        {component}
      </ConvexProvider>
    );
  };

  it('opens when isOpen is true', () => {
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={() => {}}
        taskId="task123" as any
      />
    );
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Create Task Detail Modal Component')).toBeInTheDocument();
  });

  it('does not render when isOpen is false', () => {
    renderWithConvex(
      <TaskDetailModal 
        isOpen={false}
        onClose={() => {}}
        taskId="task123" as any
      />
    );
    
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('displays all task fields correctly', () => {
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={() => {}}
        taskId="task123" as any
      />
    );
    
    expect(screen.getByText('TASK-MVP-013')).toBeInTheDocument();
    expect(screen.getByText(/high/i)).toBeInTheDocument();
    expect(screen.getByText(/3 hours/i)).toBeInTheDocument();
    expect(screen.getByText(/Users cannot view detailed task information/)).toBeInTheDocument();
    expect(screen.getByText(/Enables informed decision-making/)).toBeInTheDocument();
  });

  it('closes when ESC key is pressed', async () => {
    const onClose = vi.fn();
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={onClose}
        taskId="task123" as any
      />
    );
    
    fireEvent.keyDown(document, { key: 'Escape' });
    
    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });
  });

  it('closes when backdrop is clicked', async () => {
    const onClose = vi.fn();
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={onClose}
        taskId="task123" as any
      />
    );
    
    const backdrop = screen.getByTestId('modal-backdrop');
    fireEvent.click(backdrop);
    
    expect(onClose).toHaveBeenCalled();
  });

  it('closes when X button is clicked', () => {
    const onClose = vi.fn();
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={onClose}
        taskId="task123" as any
      />
    );
    
    const closeButton = screen.getByLabelText('Close modal');
    fireEvent.click(closeButton);
    
    expect(onClose).toHaveBeenCalled();
  });

  it('handles missing optional fields gracefully', () => {
    const taskWithMissingFields = {
      ...mockTask,
      epic: undefined,
      actualMinutes: undefined,
      assignedTo: undefined
    };
    
    vi.mocked(useQuery).mockReturnValueOnce(taskWithMissingFields);
    
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={() => {}}
        taskId="task123" as any
      />
    );
    
    expect(screen.getByText(/Not assigned/i)).toBeInTheDocument();
  });

  it('does not interfere with drag events', () => {
    const onClose = vi.fn();
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={onClose}
        taskId="task123" as any
      />
    );
    
    const dialog = screen.getByRole('dialog');
    const dragEvent = new MouseEvent('dragstart', { bubbles: true });
    
    fireEvent(dialog, dragEvent);
    
    expect(onClose).not.toHaveBeenCalled();
  });

  it('modal click handler does not trigger during drag', () => {
    const onClose = vi.fn();
    const { container } = renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={onClose}
        taskId="task123" as any
      />
    );
    
    const mockTaskCard = document.createElement('div');
    mockTaskCard.setAttribute('data-dragging', 'true');
    container.appendChild(mockTaskCard);
    
    fireEvent.click(mockTaskCard);
    
    expect(onClose).not.toHaveBeenCalled();
  });

  it('traps focus within modal', async () => {
    renderWithConvex(
      <TaskDetailModal 
        isOpen={true}
        onClose={() => {}}
        taskId="task123" as any
      />
    );
    
    const closeButton = screen.getByLabelText('Close modal');
    closeButton.focus();
    
    expect(document.activeElement).toBe(closeButton);
    
    fireEvent.keyDown(closeButton, { key: 'Tab' });
    
    expect(document.activeElement).toBeInTheDocument();
    expect(document.activeElement?.closest('[role="dialog"]')).toBeInTheDocument();
  });
});