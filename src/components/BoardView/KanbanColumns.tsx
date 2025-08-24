import React from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';

interface KanbanColumnsProps {
  board: any;
  boardId?: Id<'boards'>;
}

export const KanbanColumns: React.FC<KanbanColumnsProps> = ({ board, boardId }) => {
  const columns = board.boardStructure?.columns || [];
  
  // Query real tasks from Convex if boardId is provided
  const convexTasks = useQuery(
    api.tasks.getTasksByBoard,
    boardId ? { boardId } : 'skip'
  );
  
  // Use Convex tasks if available, otherwise fall back to initial tasks
  const tasks = convexTasks || board.boardStructure?.initialTasks || [];

  if (columns.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <svg 
          className="mx-auto h-12 w-12 text-gray-400 mb-4" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" 
          />
        </svg>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Columns Defined</h3>
        <p className="text-gray-500">This board doesn't have any kanban columns yet.</p>
      </div>
    );
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns
        .sort((a: any, b: any) => a.order - b.order)
        .map((column: any) => (
          <KanbanColumn 
            key={column.name} 
            column={column}
            tasks={tasks.filter((task: any) => {
              // Support both column formats (from Convex and from boardStructure)
              const taskColumn = task.column || task.columnId;
              return taskColumn === column.name || taskColumn === column.name.toLowerCase().replace(/\s+/g, '_');
            })}
          />
        ))}
    </div>
  );
};

interface KanbanColumnProps {
  column: {
    name: string;
    description: string;
    order: number;
  };
  tasks: Array<{
    title: string;
    description?: string;
    problemStatement?: string;
    priority: string;
    taskId?: string;
    status?: string;
  }>;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ column, tasks }) => {
  return (
    <div className="flex-shrink-0 w-80">
      <div className="bg-gray-100 rounded-lg p-4">
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">{column.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{column.description}</p>
          <div className="mt-2 text-sm text-gray-500">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </div>
        </div>
        
        <div className="space-y-3">
          {tasks.map((task, index) => (
            <TaskCard key={index} task={task} />
          ))}
          
          {tasks.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              <p className="text-sm">No tasks in this column</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface TaskCardProps {
  task: {
    title: string;
    description?: string;
    problemStatement?: string;
    priority: string;
    taskId?: string;
    status?: string;
  };
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const priorityColors = {
    critical: 'bg-red-100 text-red-800 border-red-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-green-100 text-green-800 border-green-200',
  };

  const priorityClass = priorityColors[task.priority as keyof typeof priorityColors] || priorityColors.medium;
  
  // Use description or problemStatement, whichever is available
  const taskDescription = task.description || task.problemStatement || '';

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow cursor-pointer">
      {task.taskId && (
        <div className="text-xs text-gray-500 mb-2 font-mono">{task.taskId}</div>
      )}
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
        <span className={`px-2 py-1 rounded text-xs font-medium border ${priorityClass}`}>
          {task.priority}
        </span>
      </div>
      {taskDescription && (
        <p className="text-sm text-gray-600 line-clamp-2">{taskDescription}</p>
      )}
      {task.status && task.status !== 'active' && (
        <div className="mt-2 text-xs text-gray-500">Status: {task.status}</div>
      )}
    </div>
  );
};