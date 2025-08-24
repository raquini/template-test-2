import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TaskMetrics } from '../TaskMetrics';

describe('TaskMetrics', () => {
  it('displays total task count', () => {
    const metrics = {
      totalTasks: 10,
      completedTasks: 3,
      inProgressTasks: 4,
      todoTasks: 3
    };

    render(<TaskMetrics metrics={metrics} />);
    
    expect(screen.getByText('Total Tasks')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('displays completed task count', () => {
    const metrics = {
      totalTasks: 10,
      completedTasks: 3,
      inProgressTasks: 4,
      todoTasks: 3
    };

    render(<TaskMetrics metrics={metrics} />);
    
    expect(screen.getByText('Completed')).toBeInTheDocument();
    const allThrees = screen.getAllByText('3');
    expect(allThrees.length).toBeGreaterThan(0);
  });

  it('displays in-progress task count', () => {
    const metrics = {
      totalTasks: 10,
      completedTasks: 3,
      inProgressTasks: 4,
      todoTasks: 3
    };

    render(<TaskMetrics metrics={metrics} />);
    
    expect(screen.getByText('In Progress')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('displays todo task count', () => {
    const metrics = {
      totalTasks: 10,
      completedTasks: 3,
      inProgressTasks: 4,
      todoTasks: 3
    };

    render(<TaskMetrics metrics={metrics} />);
    
    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByTestId('todo-count')).toHaveTextContent('3');
  });

  it('handles zero tasks gracefully', () => {
    const metrics = {
      totalTasks: 0,
      completedTasks: 0,
      inProgressTasks: 0,
      todoTasks: 0
    };

    render(<TaskMetrics metrics={metrics} />);
    
    expect(screen.getByText('Total Tasks')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});