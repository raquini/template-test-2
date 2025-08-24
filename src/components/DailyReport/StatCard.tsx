import { FC } from 'react';

interface StatCardProps {
  emoji: string;
  value: number;
  label: string;
}

export const StatCard: FC<StatCardProps> = ({
  emoji,
  value,
  label,
}) => (
  <div className="text-center">
    <div className="text-2xl mb-1">{emoji}</div>
    <div className="text-xl font-bold text-gray-900">{value}</div>
    <div className="text-xs text-gray-600">{label}</div>
  </div>
);