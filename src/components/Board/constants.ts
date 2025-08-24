import { ColumnConfig } from './types';

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: 'new_task',
    title: 'New Task',
    color: 'bg-purple-100',
    description: 'Newly created tasks'
  },
  {
    key: 'ready_for_development',
    title: 'Ready for Development',
    color: 'bg-blue-100',
    description: 'Tasks ready to be worked on'
  },
  {
    key: 'in_development',
    title: 'In Development',
    color: 'bg-yellow-100',
    description: 'Tasks currently being worked on'
  },
  {
    key: 'developed',
    title: 'Developed',
    color: 'bg-green-100',
    description: 'Tasks completed and ready for review'
  },
  {
    key: 'human_approved',
    title: 'Human-approved',
    color: 'bg-indigo-100',
    description: 'Tasks approved by human review'
  },
  {
    key: 'done',
    title: 'Done',
    color: 'bg-gray-100',
    description: 'Completed tasks'
  }
];

export const PRIORITY_ORDER: Record<string, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3
};

export const PRIORITY_COLORS = {
  border: {
    critical: 'border-red-500',
    high: 'border-orange-500',
    medium: 'border-yellow-500',
    low: 'border-green-500',
    default: 'border-gray-300'
  },
  badge: {
    critical: 'bg-red-100 text-red-700',
    high: 'bg-orange-100 text-orange-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-green-100 text-green-700'
  }
};