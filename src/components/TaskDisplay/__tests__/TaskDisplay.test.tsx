import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskDisplay } from '../index';
import { TaskData } from '../types';

const mockTask: TaskData = {
  _id: 'task1' as TaskData['_id'],
  taskId: 'TASK-001',
  title: 'Implement Feature Component',
  priority: 'high',
  estimatedMinutes: 120,
  actualMinutes: 60,
  tags: ['frontend', 'component', 'react'],
  assignedTo: 'ai',
  problemStatement: 'Users need a way to interact with features',
  businessValue: 'Improves user engagement',
  userStory: 'As a user, I want to interact with features',
  implementationSteps: [
    {
      stepNumber: 1,
      title: 'Create component',
      description: 'Build the basic component structure'
    },
    {
      stepNumber: 2,
      title: 'Add styling',
      description: 'Apply Tailwind CSS classes'
    }
  ],
  acceptanceCriteria: {
    criteria: ['Component renders', 'Handles user input'],
    validationSteps: ['Test rendering', 'Test interactions']
  },
  testSpecs: {
    unit: {
      coverage: 95,
      testCases: ['Renders correctly', 'Handles clicks']
    }
  }
};

describe('TaskDisplay', () => {
  it('renders task title and priority', () => {
    render(<TaskDisplay task={mockTask} />);
    
    expect(screen.getByText('Implement Feature Component')).toBeInTheDocument();
    expect(screen.getByText('TASK-001')).toBeInTheDocument();
  });
  
  it('displays task metrics', () => {
    render(<TaskDisplay task={mockTask} />);
    
    expect(screen.queryByText(/Est: 2h/)).not.toBeInTheDocument();
    expect(screen.getByText(/Actual: 1h/)).toBeInTheDocument();
    expect(screen.getByText(/2 implementation steps/)).toBeInTheDocument();
    expect(screen.getByText(/2 acceptance criteria/)).toBeInTheDocument();
    expect(screen.getByText(/95% test coverage/)).toBeInTheDocument();
  });
  
  it('shows tags correctly', () => {
    render(<TaskDisplay task={mockTask} />);
    
    expect(screen.getByText('frontend')).toBeInTheDocument();
    expect(screen.getByText('component')).toBeInTheDocument();
    expect(screen.getByText('react')).toBeInTheDocument();
  });
  
  it('handles click events', () => {
    const handleClick = vi.fn();
    render(<TaskDisplay task={mockTask} onClick={handleClick} />);
    
    const taskElement = screen.getByRole('button');
    fireEvent.click(taskElement);
    
    expect(handleClick).toHaveBeenCalledWith('task1');
  });
  
  it('renders in compact mode', () => {
    render(<TaskDisplay task={mockTask} isCompact={true} />);
    
    expect(screen.queryByText(mockTask.userStory)).not.toBeInTheDocument();
    expect(screen.queryByText(/2 implementation steps/)).not.toBeInTheDocument();
  });
  
  it('applies correct priority styling', () => {
    const { container } = render(<TaskDisplay task={mockTask} />);
    const taskElement = container.firstChild;
    
    expect(taskElement).toHaveClass('border-orange-400');
    expect(taskElement).toHaveClass('bg-[#FFF9F0]');
  });
  
  it('handles tasks with minimal data', () => {
    const minimalTask: TaskData = {
      ...mockTask,
      actualMinutes: undefined,
      implementationSteps: undefined,
      acceptanceCriteria: undefined,
      testSpecs: undefined,
      tags: []
    };
    
    render(<TaskDisplay task={minimalTask} />);
    
    expect(screen.getByText('Implement Feature Component')).toBeInTheDocument();
    expect(screen.queryByText(/Actual:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/steps/)).not.toBeInTheDocument();
  });

  it('does not display estimated time field', () => {
    render(<TaskDisplay task={mockTask} />);
    
    expect(screen.queryByText(/Est:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Estimated:/)).not.toBeInTheDocument();
    expect(screen.getByText(/Actual: 1h/)).toBeInTheDocument();
  });

  it('maintains clean layout without estimated time', () => {
    const { container } = render(<TaskDisplay task={mockTask} />);
    const footerElements = container.querySelectorAll('.text-xs');
    const footerElement = footerElements[footerElements.length - 1];
    
    expect(footerElement).toBeInTheDocument();
    expect(footerElement).toHaveClass('flex', 'items-center', 'justify-between');
  });
});