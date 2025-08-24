export const formatTime = (minutes?: number): string => {
  if (!minutes) return '0h';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

export const priorityEmoji: Record<string, string> = {
  critical: '🔴',
  high: '🟠',
  medium: '🟡',
  low: '🟢'
};

export const priorityBorderColors: Record<string, string> = {
  critical: 'border-red-500',
  high: 'border-orange-500',
  medium: 'border-yellow-500',
  low: 'border-green-500'
};

export const calculateProgress = (task: any): number => {
  let completed = 0;
  let total = 0;

  if (task.implementationSteps?.length) {
    total += task.implementationSteps.length;
    completed += task.implementationSteps.filter((s: any) => s.completed).length || 0;
  }

  if (task.acceptanceCriteria?.criteria?.length) {
    total += task.acceptanceCriteria.criteria.length;
    completed += task.acceptanceCriteria.criteria.filter((c: any) => c.completed).length || 0;
  }

  return total > 0 ? Math.round((completed / total) * 100) : 0;
};