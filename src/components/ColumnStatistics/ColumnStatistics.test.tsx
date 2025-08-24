import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ColumnStatistics } from './index';
import { ColumnStatisticsData } from './types';

const mockStatistics: ColumnStatisticsData = {
  columnId: 'new_task',
  columnName: 'New Task',
  taskCount: 5,
  totalEstimatedMinutes: 360,
  totalActualMinutes: 240,
  priorityCounts: {
    critical: 1,
    high: 2,
    medium: 2,
    low: 0,
  },
};

describe('ColumnStatistics', () => {
  it('should render compact view', () => {
    render(<ColumnStatistics statistics={mockStatistics} isCompact={true} />);
    
    expect(screen.getByText('Tasks')).toBeInTheDocument();
    expect(screen.queryByText('5')).not.toBeInTheDocument();
    expect(screen.queryByText('6h 0m')).not.toBeInTheDocument();
  });

  it('should render full view', () => {
    render(<ColumnStatistics statistics={mockStatistics} isCompact={false} />);
    
    expect(screen.getByText('New Task')).toBeInTheDocument();
    expect(screen.getByText('5 tasks')).toBeInTheDocument();
    expect(screen.getByText('Est:')).toBeInTheDocument();
    expect(screen.getByText('6h 0m')).toBeInTheDocument();
    expect(screen.getByText('Actual:')).toBeInTheDocument();
    expect(screen.getByText('4h 0m')).toBeInTheDocument();
  });

  it('should display priority counts', () => {
    render(<ColumnStatistics statistics={mockStatistics} isCompact={false} />);
    
    expect(screen.getByText('1 critical')).toBeInTheDocument();
    expect(screen.getByText('2 high')).toBeInTheDocument();
    expect(screen.getByText('2 medium')).toBeInTheDocument();
    expect(screen.queryByText('0 low')).not.toBeInTheDocument();
  });

  it('should format time correctly for minutes only', () => {
    const statsWithMinutes = {
      ...mockStatistics,
      totalEstimatedMinutes: 45,
      totalActualMinutes: 30,
    };
    
    render(<ColumnStatistics statistics={statsWithMinutes} isCompact={false} />);
    
    expect(screen.getByText('45m')).toBeInTheDocument();
    expect(screen.getByText('30m')).toBeInTheDocument();
  });

  it('should format time correctly for hours and minutes', () => {
    const statsWithHoursAndMinutes = {
      ...mockStatistics,
      totalEstimatedMinutes: 135,
      totalActualMinutes: 90,
    };
    
    render(<ColumnStatistics statistics={statsWithHoursAndMinutes} isCompact={false} />);
    
    expect(screen.getByText('2h 15m')).toBeInTheDocument();
    expect(screen.getByText('1h 30m')).toBeInTheDocument();
  });

  it('should not display actual time when zero', () => {
    const statsWithoutActual = {
      ...mockStatistics,
      totalActualMinutes: 0,
    };
    
    render(<ColumnStatistics statistics={statsWithoutActual} isCompact={false} />);
    
    expect(screen.queryByText('Actual:')).not.toBeInTheDocument();
  });

  it('should apply correct priority colors', () => {
    render(
      <ColumnStatistics statistics={mockStatistics} isCompact={false} />
    );
    
    const criticalElement = screen.getByText('1 critical');
    expect(criticalElement.className).toContain('bg-red-100');
    expect(criticalElement.className).toContain('text-red-700');
    
    const highElement = screen.getByText('2 high');
    expect(highElement.className).toContain('bg-orange-100');
    expect(highElement.className).toContain('text-orange-700');
    
    const mediumElement = screen.getByText('2 medium');
    expect(mediumElement.className).toContain('bg-yellow-100');
    expect(mediumElement.className).toContain('text-yellow-700');
  });

  it('should handle empty priority counts', () => {
    const statsWithNoPriorities = {
      ...mockStatistics,
      priorityCounts: {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
      },
    };
    
    render(<ColumnStatistics statistics={statsWithNoPriorities} isCompact={false} />);
    
    expect(screen.queryByText(/critical/)).not.toBeInTheDocument();
    expect(screen.queryByText(/high/)).not.toBeInTheDocument();
    expect(screen.queryByText(/medium/)).not.toBeInTheDocument();
    expect(screen.queryByText(/low/)).not.toBeInTheDocument();
  });

  it('should apply correct styling in full view', () => {
    const { container } = render(
      <ColumnStatistics statistics={mockStatistics} isCompact={false} />
    );
    
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('space-y-3');
    expect(wrapper.className).toContain('p-3');
    expect(wrapper.className).toContain('bg-gray-50');
    expect(wrapper.className).toContain('rounded-lg');
  });

  it('should apply correct styling in compact view', () => {
    const { container } = render(
      <ColumnStatistics statistics={mockStatistics} isCompact={true} />
    );
    
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('flex');
    expect(wrapper.className).toContain('items-center');
    expect(wrapper.className).toContain('gap-2');
    expect(wrapper.className).toContain('text-xs');
  });

  it('should only display Tasks label without numbers in compact view', () => {
    render(<ColumnStatistics statistics={mockStatistics} isCompact={true} />);
    
    const tasksLabel = screen.getByText('Tasks');
    expect(tasksLabel).toBeInTheDocument();
    expect(tasksLabel.className).toContain('text-gray-500');
    
    // Ensure no numbers or time are displayed
    expect(screen.queryByText(/\d+/)).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+h/)).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+m/)).not.toBeInTheDocument();
  });
});