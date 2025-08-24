import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ColumnDistribution } from '../ColumnDistribution';

describe('ColumnDistribution', () => {
  it('shows task counts per column', () => {
    const distribution = [
      { column: 'backlog', count: 5, label: 'Backlog' },
      { column: 'todo', count: 3, label: 'To Do' },
      { column: 'in_progress', count: 2, label: 'In Progress' },
      { column: 'done', count: 10, label: 'Done' }
    ];

    render(<ColumnDistribution distribution={distribution} />);
    
    expect(screen.getByText('Task Distribution')).toBeInTheDocument();
    expect(screen.getByText('Backlog')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('In Progress')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('displays visual bars for each column', () => {
    const distribution = [
      { column: 'backlog', count: 5, label: 'Backlog' },
      { column: 'todo', count: 3, label: 'To Do' }
    ];

    render(<ColumnDistribution distribution={distribution} />);
    
    const bars = screen.getAllByTestId(/bar-/);
    expect(bars).toHaveLength(2);
  });

  it('handles empty distribution', () => {
    render(<ColumnDistribution distribution={[]} />);
    
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('calculates percentages correctly', () => {
    const distribution = [
      { column: 'backlog', count: 10, label: 'Backlog' },
      { column: 'done', count: 10, label: 'Done' }
    ];

    render(<ColumnDistribution distribution={distribution} />);
    
    const backlogBar = screen.getByTestId('bar-backlog');
    const doneBar = screen.getByTestId('bar-done');
    
    expect(backlogBar).toHaveStyle({ width: '50%' });
    expect(doneBar).toHaveStyle({ width: '50%' });
  });

  it('shows zero count columns', () => {
    const distribution = [
      { column: 'backlog', count: 0, label: 'Backlog' },
      { column: 'todo', count: 5, label: 'To Do' }
    ];

    render(<ColumnDistribution distribution={distribution} />);
    
    expect(screen.getByText('Backlog')).toBeInTheDocument();
    expect(screen.getByTestId('count-backlog')).toHaveTextContent('0');
  });
});