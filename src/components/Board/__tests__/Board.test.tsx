import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Board } from '../index';
import { Id } from '../../../../convex/_generated/dataModel';
import { useQuery } from 'convex/react';

vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(() => vi.fn())
}));

vi.mock('../../../hooks/useRealtimeSync', () => ({
  useRealtimeSync: vi.fn(() => ({
    boardData: undefined,
    activeUsers: [],
    isConnected: true,
    broadcastMove: vi.fn(),
    updatePresence: vi.fn(),
  }))
}));

vi.mock('../../../hooks/useColumnState', () => ({
  useColumnState: vi.fn(() => ({
    columns: [
      { id: 'new_task', name: 'New Task', order: 0, allowedTransitions: ['ready_for_development'] },
      { id: 'ready_for_development', name: 'Ready for Development', order: 1, allowedTransitions: ['in_development'] },
      { id: 'in_development', name: 'In Development', order: 2, allowedTransitions: ['developed'] },
      { id: 'developed', name: 'Developed', order: 3, allowedTransitions: ['human_approved'] },
      { id: 'human_approved', name: 'Human-approved', order: 4, allowedTransitions: ['done'] },
      { id: 'done', name: 'Done', order: 5, allowedTransitions: [] }
    ],
    canTransition: vi.fn(() => true),
    moveTask: vi.fn(),
    bulkMoveTasks: vi.fn(),
    isMoving: false,
    columnStatistics: []
  }))
}));

// Mock TaskDisplay to render h4 elements for titles
vi.mock('../../TaskDisplay', () => ({
  TaskDisplay: vi.fn(({ task, onClick }) => (
    <div 
      className="cursor-pointer"
      onClick={() => onClick && onClick(task._id)}
    >
      <h4>{task.title}</h4>
      <span>{task.priority}</span>
    </div>
  ))
}));

const mockUseQuery = vi.mocked(useQuery);

describe('Board Component', () => {
  const mockBoardId = 'board1' as Id<'boards'>;
  const mockOnTaskClick = vi.fn();

  const mockBoard = {
    _id: mockBoardId,
    name: 'Sprint 2024-Q1',
    description: 'Q1 development tasks and features',
    createdAt: Date.now(),
    createdBy: 'user1',
    updatedAt: Date.now(),
    isActive: true,
    taskCount: 5
  };

  const mockTasks = [
    {
      _id: 'task1' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'new_task',
      position: 0,
      title: 'Setup CI/CD pipeline',
      priority: 'high',
      complexity: 'high',
      estimatedHours: 16,
      tags: ['devops', 'infrastructure'],
      assignee: 'DevOps Team'
    },
    {
      _id: 'task2' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'ready_for_development',
      position: 0,
      title: 'Implement user profile page',
      priority: 'medium',
      complexity: 'medium',
      estimatedHours: 8,
      tags: ['frontend', 'feature'],
      assignee: 'Alice'
    },
    {
      _id: 'task3' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'in_development',
      position: 0,
      title: 'Fix authentication bug',
      priority: 'critical',
      complexity: 'low',
      estimatedHours: 2,
      tags: ['bug', 'auth'],
      assignee: 'Bob'
    },
    {
      _id: 'task4' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'developed',
      position: 0,
      title: 'Add dark mode support',
      priority: 'low',
      complexity: 'medium',
      estimatedHours: 6,
      tags: ['frontend', 'ui'],
      assignee: 'Charlie'
    },
    {
      _id: 'task5' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'human_approved',
      position: 0,
      title: 'Database optimization',
      priority: 'medium',
      complexity: 'high',
      estimatedHours: 12,
      tags: ['backend', 'performance'],
      assignee: 'Backend Team'
    },
    {
      _id: 'task6' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'done',
      position: 0,
      title: 'Update documentation',
      priority: 'low',
      complexity: 'low',
      estimatedHours: 3,
      tags: ['docs'],
      assignee: 'Tech Writer'
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    let callCount = 0;
    mockUseQuery.mockImplementation(() => {
      callCount++;
      if (callCount === 1) {
        return mockBoard;
      }
      if (callCount === 2) {
        return mockTasks;
      }
      return undefined;
    });
  });

  it('renders board header with name and description', () => {
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('Sprint 2024-Q1')).toBeInTheDocument();
    expect(screen.getByText('Q1 development tasks and features')).toBeInTheDocument();
  });

  it('renders all six columns with correct titles', () => {
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('New Task')).toBeInTheDocument();
    expect(screen.getByText('Ready for Development')).toBeInTheDocument();
    expect(screen.getByText('In Development')).toBeInTheDocument();
    expect(screen.getByText('Developed')).toBeInTheDocument();
    expect(screen.getByText('Human-approved')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
  });

  it('displays loading state when data is loading', () => {
    mockUseQuery.mockReturnValue(undefined);

    const { container } = render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    // Check for skeleton loading elements
    const skeletons = container.querySelectorAll('.animate-pulse');
    expect(skeletons.length).toBeGreaterThan(0);
    expect(container.querySelector('.bg-accent')).toBeInTheDocument();
  });

  it('displays error state when board not found', () => {
    let callCount = 0;
    mockUseQuery.mockImplementation(() => {
      callCount++;
      if (callCount === 1) {
        return null;
      }
      if (callCount === 2) {
        return [];
      }
      return undefined;
    });

    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('Board not found')).toBeInTheDocument();
  });

  it('distributes tasks to correct columns', () => {
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('Setup CI/CD pipeline')).toBeInTheDocument();
    expect(screen.getByText('Implement user profile page')).toBeInTheDocument();
    expect(screen.getByText('Fix authentication bug')).toBeInTheDocument();
    expect(screen.getByText('Add dark mode support')).toBeInTheDocument();
    expect(screen.getByText('Database optimization')).toBeInTheDocument();
    expect(screen.getByText('Update documentation')).toBeInTheDocument();
  });

  it('handles task click events', () => {
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    const task = screen.getByText('Fix authentication bug').closest('div[class*=cursor-pointer]');
    fireEvent.click(task!);
    
    expect(mockOnTaskClick).toHaveBeenCalledWith('task3');
  });

  it('sorts tasks by priority within columns', () => {
    const criticalTask = {
      _id: 'task-critical' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'in_development',
      position: 1,
      title: 'Critical priority task',
      priority: 'critical',
      complexity: 'high',
      estimatedHours: 4,
      tags: [],
      assignee: 'Dev'
    };
    
    const mediumTask = {
      _id: 'task-medium' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'in_development',
      position: 0,
      title: 'Medium priority task',
      priority: 'medium',
      complexity: 'medium',
      estimatedHours: 2,
      tags: [],
      assignee: 'Dev'
    };
    
    const lowTask = {
      _id: 'task-low' as Id<'tasks'>,
      boardId: mockBoardId,
      column: 'in_development',
      position: 2,
      title: 'Low priority task',
      priority: 'low',
      complexity: 'low',
      estimatedHours: 1,
      tags: [],
      assignee: 'Dev'
    };

    const tasksWithPriorities = [lowTask, mediumTask, criticalTask];

    let callCount = 0;
    mockUseQuery.mockImplementation(() => {
      callCount++;
      if (callCount === 1) {
        return mockBoard;
      }
      if (callCount === 2) {
        return tasksWithPriorities;
      }
      return undefined;
    });

    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    const inDevColumn = screen.getByText('In Development').closest('div')?.parentElement;
    const tasksInOrder = Array.from(inDevColumn?.querySelectorAll('h4') || []);
    
    expect(tasksInOrder).toHaveLength(3);
    
    expect(tasksInOrder[0]).toHaveTextContent('Critical priority task');
    expect(tasksInOrder[1]).toHaveTextContent('Medium priority task');
    expect(tasksInOrder[2]).toHaveTextContent('Low priority task');
  });

  it('handles board without description', () => {
    const boardWithoutDescription = { ...mockBoard, description: undefined };
    
    let callCount = 0;
    mockUseQuery.mockImplementation(() => {
      callCount++;
      if (callCount === 1) {
        return boardWithoutDescription;
      }
      if (callCount === 2) {
        return mockTasks;
      }
      return undefined;
    });

    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    expect(screen.getByText('Sprint 2024-Q1')).toBeInTheDocument();
    expect(screen.queryByText('Q1 development tasks and features')).not.toBeInTheDocument();
  });

  it('handles empty board with no tasks', () => {
    let callCount = 0;
    mockUseQuery.mockImplementation(() => {
      callCount++;
      if (callCount === 1) {
        return mockBoard;
      }
      if (callCount === 2) {
        return [];
      }
      return undefined;
    });

    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    const emptyStates = screen.getAllByText('Drop tasks here');
    expect(emptyStates).toHaveLength(6);
  });

  it('applies responsive grid layout', () => {
    const { container } = render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    const gridContainer = container.querySelector('.grid.grid-cols-6');
    expect(gridContainer).toBeInTheDocument();
    expect(gridContainer).toHaveClass('grid', 'grid-cols-6', 'gap-4', 'p-4', 'min-w-[1200px]');
  });

  it('applies correct column background colors', () => {
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    const newTaskColumn = screen.getByText('New Task').closest('div');
    expect(newTaskColumn).toHaveClass('bg-purple-100');

    const readyColumn = screen.getByText('Ready for Development').closest('div');
    expect(readyColumn).toHaveClass('bg-blue-100');

    const inDevColumn = screen.getByText('In Development').closest('div');
    expect(inDevColumn).toHaveClass('bg-yellow-100');

    const developedColumn = screen.getByText('Developed').closest('div');
    expect(developedColumn).toHaveClass('bg-green-100');

    const approvedColumn = screen.getByText('Human-approved').closest('div');
    expect(approvedColumn).toHaveClass('bg-indigo-100');

    const doneColumn = screen.getByText('Done').closest('div');
    expect(doneColumn).toHaveClass('bg-gray-100');
  });

  it('shows correct task counts for each column', () => {
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
      />
    );

    const taskCounts = screen.getAllByText(/\d+ task/);
    expect(taskCounts).toHaveLength(6);
    
    const counts = taskCounts.map(el => el.textContent);
    expect(counts).toContain('1 task');
  });

  it('handles onColumnDrop callback when provided', () => {
    const mockOnColumnDrop = vi.fn();
    
    render(
      <Board
        boardId={mockBoardId}
        onTaskClick={mockOnTaskClick}
        onColumnDrop={mockOnColumnDrop}
      />
    );

    expect(screen.getByText('Sprint 2024-Q1')).toBeInTheDocument();
  });
});