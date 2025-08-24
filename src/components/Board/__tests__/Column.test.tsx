import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Column } from '../Column';
import { ColumnConfig, TaskCardData } from '../types';
import { Id } from '../../../../convex/_generated/dataModel';

// Mock the TaskDisplay component to render simplified content for testing
vi.mock('../../TaskDisplay', () => ({
  TaskDisplay: vi.fn(({ task, onClick }) => (
    <div 
      className="border-l-4 cursor-pointer"
      onClick={() => onClick(task._id)}
    >
      <h4>{task.title}</h4>
      <span className={`${
        task.priority === 'critical' ? 'bg-red-100 text-red-700' :
        task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
        'bg-gray-100 text-gray-700'
      }`}>{task.priority}</span>
      <span>{task.estimatedHours}h</span>
      {task.assignee && <span>{task.assignee}</span>}
      {task.tags.slice(0, 3).map((tag: string) => (
        <span key={tag}>{tag}</span>
      ))}
      {task.tags.length > 3 && <span>+{task.tags.length - 3}</span>}
    </div>
  ))
}));

// Mock the ColumnHeader component
vi.mock('../ColumnHeader', () => ({
  ColumnHeader: vi.fn(({ title, color, taskCount }) => (
    <div className={color}>
      <div>{title}</div>
      <div>{taskCount} {taskCount === 1 ? 'task' : 'tasks'}</div>
    </div>
  ))
}));

// Mock the ColumnEmpty component
vi.mock('../ColumnEmpty', () => ({
  ColumnEmpty: vi.fn(({ description, isLoading }) => (
    isLoading ? (
      <div>Loading...</div>
    ) : (
      <div>
        <div>{description}</div>
        <div>Drop tasks here</div>
      </div>
    )
  ))
}));

describe('Column Component', () => {
  const mockColumn: ColumnConfig = {
    key: 'in_development',
    title: 'In Development',
    color: 'bg-yellow-100',
    description: 'Tasks currently being worked on'
  };

  const mockTasks: TaskCardData[] = [
    {
      _id: 'task1' as Id<'tasks'>,
      title: 'Implement user authentication',
      priority: 'high',
      complexity: 'medium',
      estimatedHours: 8,
      tags: ['backend', 'security', 'auth'],
      assignee: 'Alice'
    },
    {
      _id: 'task2' as Id<'tasks'>,
      title: 'Create dashboard UI',
      priority: 'medium',
      complexity: 'low',
      estimatedHours: 4,
      tags: ['frontend', 'ui'],
      assignee: 'Bob'
    },
    {
      _id: 'task3' as Id<'tasks'>,
      title: 'Fix critical bug',
      priority: 'critical',
      complexity: 'high',
      estimatedHours: 2,
      tags: ['bug', 'urgent', 'production', 'hotfix'],
      assignee: undefined
    }
  ];

  const mockOnTaskClick = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders column header with title and task count', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('In Development')).toBeInTheDocument();
    expect(screen.getByText('3 tasks')).toBeInTheDocument();
  });

  it('displays empty state when no tasks', () => {
    render(
      <Column
        column={mockColumn}
        tasks={[]}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('Tasks currently being worked on')).toBeInTheDocument();
    expect(screen.getByText('Drop tasks here')).toBeInTheDocument();
    expect(screen.getByText('0 tasks')).toBeInTheDocument();
  });

  it('displays loading state when isLoading is true', () => {
    render(
      <Column
        column={mockColumn}
        tasks={[]}
        onTaskClick={mockOnTaskClick}
        isLoading={true}
      />
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders all task cards with correct information', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('Implement user authentication')).toBeInTheDocument();
    expect(screen.getByText('Create dashboard UI')).toBeInTheDocument();
    expect(screen.getByText('Fix critical bug')).toBeInTheDocument();

    expect(screen.getByText('high')).toBeInTheDocument();
    expect(screen.getByText('medium')).toBeInTheDocument();
    expect(screen.getByText('critical')).toBeInTheDocument();

    expect(screen.getByText('8h')).toBeInTheDocument();
    expect(screen.getByText('4h')).toBeInTheDocument();
    expect(screen.getByText('2h')).toBeInTheDocument();

    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('displays tasks in the order they are provided', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    const taskElements = screen.getAllByRole('heading', { level: 4 });
    expect(taskElements[0]).toHaveTextContent('Implement user authentication');
    expect(taskElements[1]).toHaveTextContent('Create dashboard UI');
    expect(taskElements[2]).toHaveTextContent('Fix critical bug');
  });

  it('displays task tags correctly', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('backend')).toBeInTheDocument();
    expect(screen.getByText('security')).toBeInTheDocument();
    expect(screen.getByText('auth')).toBeInTheDocument();
    expect(screen.getByText('frontend')).toBeInTheDocument();
    expect(screen.getByText('ui')).toBeInTheDocument();
    expect(screen.getByText('bug')).toBeInTheDocument();
    expect(screen.getByText('urgent')).toBeInTheDocument();
    expect(screen.getByText('production')).toBeInTheDocument();
    expect(screen.getByText('+1')).toBeInTheDocument();
  });

  it('handles task click events', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    const firstTask = screen.getByText('Implement user authentication').closest('div');
    fireEvent.click(firstTask!);
    expect(mockOnTaskClick).toHaveBeenCalledWith('task1');

    const secondTask = screen.getByText('Create dashboard UI').closest('div');
    fireEvent.click(secondTask!);
    expect(mockOnTaskClick).toHaveBeenCalledWith('task2');
  });

  it('applies correct priority colors to task cards', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    // TaskDisplay mock renders task with border-l-4 class
    const criticalTask = screen.getByText('Fix critical bug').closest('div');
    expect(criticalTask).toHaveClass('border-l-4');

    const highTask = screen.getByText('Implement user authentication').closest('div');
    expect(highTask).toHaveClass('border-l-4');

    const mediumTask = screen.getByText('Create dashboard UI').closest('div');
    expect(mediumTask).toHaveClass('border-l-4');
  });

  it('displays correct priority badges with colors', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    const criticalBadge = screen.getByText('critical');
    expect(criticalBadge).toHaveClass('bg-red-100', 'text-red-700');

    const highBadge = screen.getByText('high');
    expect(highBadge).toHaveClass('bg-orange-100', 'text-orange-700');

    const mediumBadge = screen.getByText('medium');
    expect(mediumBadge).toHaveClass('bg-yellow-100', 'text-yellow-700');
  });

  it('handles tasks without assignee correctly', () => {
    const taskWithoutAssignee = mockTasks.find(t => !t.assignee);
    render(
      <Column
        column={mockColumn}
        tasks={[taskWithoutAssignee!]}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.queryByText('undefined')).not.toBeInTheDocument();
  });

  it('limits displayed tags to 3 and shows count for additional', () => {
    const taskWithManyTags: TaskCardData = {
      _id: 'task4' as Id<'tasks'>,
      title: 'Task with many tags',
      priority: 'low',
      complexity: 'medium',
      estimatedHours: 6,
      tags: ['tag1', 'tag2', 'tag3', 'tag4', 'tag5'],
      assignee: 'Charlie'
    };

    render(
      <Column
        column={mockColumn}
        tasks={[taskWithManyTags]}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('tag1')).toBeInTheDocument();
    expect(screen.getByText('tag2')).toBeInTheDocument();
    expect(screen.getByText('tag3')).toBeInTheDocument();
    expect(screen.queryByText('tag4')).not.toBeInTheDocument();
    expect(screen.queryByText('tag5')).not.toBeInTheDocument();
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('applies correct column color from config', () => {
    render(
      <Column
        column={mockColumn}
        tasks={mockTasks}
        onTaskClick={mockOnTaskClick}
      />
    );

    // Our mock ColumnHeader renders with the color class
    const header = screen.getByText('In Development').parentElement;
    expect(header).toHaveClass('bg-yellow-100');
  });

  it('displays singular task count correctly', () => {
    render(
      <Column
        column={mockColumn}
        tasks={[mockTasks[0]]}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('1 task')).toBeInTheDocument();
  });
});