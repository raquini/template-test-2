import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CompletionChart } from '../CompletionChart';

describe('CompletionChart', () => {
  it('displays completion percentage', () => {
    render(<CompletionChart completed={3} total={10} />);
    
    expect(screen.getByText('30%')).toBeInTheDocument();
    expect(screen.getByText('Completion Rate')).toBeInTheDocument();
  });

  it('shows 100% when all tasks completed', () => {
    render(<CompletionChart completed={10} total={10} />);
    
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('shows 0% when no tasks completed', () => {
    render(<CompletionChart completed={0} total={10} />);
    
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('handles empty state with no tasks', () => {
    render(<CompletionChart completed={0} total={0} />);
    
    expect(screen.getByText('No tasks')).toBeInTheDocument();
  });

  it('displays visual progress bar', () => {
    render(<CompletionChart completed={5} total={10} />);
    
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-valuenow', '50');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
  });

  it('uses different colors for different completion levels', () => {
    const { rerender } = render(<CompletionChart completed={2} total={10} />);
    let progressBar = screen.getByTestId('progress-fill');
    expect(progressBar).toHaveClass('bg-red-500');

    rerender(<CompletionChart completed={5} total={10} />);
    progressBar = screen.getByTestId('progress-fill');
    expect(progressBar).toHaveClass('bg-yellow-500');

    rerender(<CompletionChart completed={8} total={10} />);
    progressBar = screen.getByTestId('progress-fill');
    expect(progressBar).toHaveClass('bg-green-500');
  });
});