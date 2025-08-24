import { FC } from 'react';

interface HealthBadgeProps {
  health: string;
  isCompact?: boolean;
  completionRate?: number;
}

const getHealthColor = (status: string): string => {
  const colors = {
    excellent: 'text-green-600 bg-green-50',
    good: 'text-blue-600 bg-blue-50',
    fair: 'text-yellow-600 bg-yellow-50',
    'needs-attention': 'text-red-600 bg-red-50',
  };
  return colors[status as keyof typeof colors] || 'text-gray-600 bg-gray-50';
};

const getHealthEmoji = (status: string): string => {
  const emojis = {
    excellent: '🚀',
    good: '✅',
    fair: '⚠️',
    'needs-attention': '🔴',
  };
  return emojis[status as keyof typeof emojis] || '❓';
};

export const HealthBadge: FC<HealthBadgeProps> = ({
  health,
  isCompact = false,
  completionRate,
}) => {
  const color = getHealthColor(health);
  const emoji = getHealthEmoji(health);
  const text = health.replace('-', ' ');

  if (isCompact) {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg ${color}`}>
        <span className="text-lg">{emoji}</span>
        <span className="font-medium capitalize">{text}</span>
        {completionRate !== undefined && (
          <span className="text-sm opacity-75">{completionRate}% complete</span>
        )}
      </div>
    );
  }

  return (
    <div className={`px-3 py-1 rounded-full ${color}`}>
      <span className="text-sm font-medium capitalize">
        {emoji} {text}
      </span>
    </div>
  );
};