import { PriorityLevel } from './types';

export const formatTimeEstimate = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }
  return `${mins}m`;
};

export const getPriorityColor = (priority: string): string => {
  const colors = {
    critical: 'bg-red-950/50 text-red-400 border-red-800',
    high: 'bg-orange-950/50 text-orange-400 border-orange-800',
    medium: 'bg-yellow-950/50 text-yellow-400 border-yellow-800',
    low: 'bg-green-950/50 text-green-400 border-green-800'
  };
  return colors[priority as PriorityLevel] || colors.medium;
};

export const getPriorityIcon = (priority: string): string => {
  const icons = {
    critical: '🔴',
    high: '🟠',
    medium: '🟡',
    low: '🟢'
  };
  return icons[priority as PriorityLevel] || '🟡';
};