import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TaskSummary } from '../index';

const mockTask = {
  taskId: 'TASK-001',
  title: 'Test Task',
  priority: 'high',
  estimatedMinutes: 120,
  problemStatement: 'Users cannot easily understand task requirements',
  businessValue: 'Improves team productivity by 25%',
  implementationApproach: 'Create a clear summary component with visual hierarchy',
  implementationSteps: [
    { stepNumber: 1, title: 'Create component structure', description: 'Build base component' },
    { stepNumber: 2, title: 'Add styling', description: 'Apply Tailwind CSS' },
    { stepNumber: 3, title: 'Add tests', description: 'Write unit tests' },
    { stepNumber: 4, title: 'Integration', description: 'Integrate with modal' }
  ],
  requiredExpertise: ['React', 'TypeScript', 'Tailwind'],
  tags: ['frontend', 'ui']
};

describe('TaskSummary', () => {
  it('should render task ID', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('TASK-001')).toBeInTheDocument();
  });

  it('should display priority with correct styling', () => {
    render(<TaskSummary task={mockTask} />);
    const priorityElement = screen.getByText(/HIGH/);
    expect(priorityElement).toBeInTheDocument();
    expect(priorityElement).toHaveClass('text-orange-800');
  });

  it('should format time estimate correctly for hours and minutes', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText(/2h/)).toBeInTheDocument();
  });

  it('should format time estimate correctly for minutes only', () => {
    const taskWithMinutes = { ...mockTask, estimatedMinutes: 45 };
    render(<TaskSummary task={taskWithMinutes} />);
    expect(screen.getByText(/45m/)).toBeInTheDocument();
  });

  it('should display problem statement', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('Users cannot easily understand task requirements')).toBeInTheDocument();
  });

  it('should display business value', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('Improves team productivity by 25%')).toBeInTheDocument();
  });

  it('should display implementation approach', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('Create a clear summary component with visual hierarchy')).toBeInTheDocument();
  });

  it('should show first 3 implementation steps', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('Create component structure')).toBeInTheDocument();
    expect(screen.getByText('Add styling')).toBeInTheDocument();
    expect(screen.getByText('Add tests')).toBeInTheDocument();
  });

  it('should show more steps indicator when there are more than 3 steps', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('+1 more steps...')).toBeInTheDocument();
  });

  it('should display required expertise tags', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Tailwind')).toBeInTheDocument();
  });

  it('should handle critical priority correctly', () => {
    const criticalTask = { ...mockTask, priority: 'critical' };
    render(<TaskSummary task={criticalTask} />);
    const priorityElement = screen.getByText(/CRITICAL/);
    expect(priorityElement).toHaveClass('text-red-800');
  });

  it('should handle low priority correctly', () => {
    const lowTask = { ...mockTask, priority: 'low' };
    render(<TaskSummary task={lowTask} />);
    const priorityElement = screen.getByText(/LOW/);
    expect(priorityElement).toHaveClass('text-green-800');
  });

  it('should display section headers with icons', () => {
    render(<TaskSummary task={mockTask} />);
    expect(screen.getByText('Problem')).toBeInTheDocument();
    expect(screen.getByText('Solution')).toBeInTheDocument();
    expect(screen.getByText('Business Value')).toBeInTheDocument();
    expect(screen.getByText(/Implementation Steps/)).toBeInTheDocument();
  });

  it('should handle empty implementation steps array', () => {
    const taskNoSteps = { ...mockTask, implementationSteps: [] };
    render(<TaskSummary task={taskNoSteps} />);
    expect(screen.getByText('Implementation Steps (0)')).toBeInTheDocument();
  });

  it('should handle empty expertise array', () => {
    const taskNoExpertise = { ...mockTask, requiredExpertise: [] };
    const { container } = render(<TaskSummary task={taskNoExpertise} />);
    const expertiseTags = container.querySelectorAll('.bg-indigo-100');
    expect(expertiseTags).toHaveLength(0);
  });
});