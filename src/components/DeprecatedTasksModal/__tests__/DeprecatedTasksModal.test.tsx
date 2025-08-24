import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DeprecatedTasksModal } from '../index';
import { ConvexReactClient } from 'convex/react';
import { ConvexProvider } from 'convex/react';

const mockClient = new ConvexReactClient('https://test.convex.cloud');

vi.mock('convex/react', async () => {
  const actual = await vi.importActual('convex/react');
  return {
    ...actual,
    useQuery: vi.fn(() => [
      {
        _id: 'task1',
        taskId: 'TASK-MVP-017',
        title: 'Test Deprecated Task',
        priority: 'high',
        deprecationReason: 'Approach changed',
        deprecatedAt: Date.now(),
        deprecatedBy: 'test-user',
        column: 'ready_for_development'
      }
    ])
  };
});

describe('DeprecatedTasksModal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    boardId: 'board123' as any
  };

  it('should not render when isOpen is false', () => {
    const { container } = render(
      <ConvexProvider client={mockClient}>
        <DeprecatedTasksModal {...defaultProps} isOpen={false} />
      </ConvexProvider>
    );
    expect(container.firstChild).toBeNull();
  });

  it('should render modal when isOpen is true', () => {
    render(
      <ConvexProvider client={mockClient}>
        <DeprecatedTasksModal {...defaultProps} />
      </ConvexProvider>
    );
    expect(screen.getByText('Deprecated Tasks')).toBeInTheDocument();
  });

  it('should display deprecated task details', () => {
    render(
      <ConvexProvider client={mockClient}>
        <DeprecatedTasksModal {...defaultProps} />
      </ConvexProvider>
    );
    expect(screen.getByText('TASK-MVP-017')).toBeInTheDocument();
    expect(screen.getByText('Test Deprecated Task')).toBeInTheDocument();
    expect(screen.getByText(/Approach changed/)).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <ConvexProvider client={mockClient}>
        <DeprecatedTasksModal {...defaultProps} onClose={onClose} />
      </ConvexProvider>
    );
    
    const closeButton = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should display count of deprecated tasks', () => {
    render(
      <ConvexProvider client={mockClient}>
        <DeprecatedTasksModal {...defaultProps} />
      </ConvexProvider>
    );
    expect(screen.getByText(/1 task marked as deprecated/)).toBeInTheDocument();
  });
});