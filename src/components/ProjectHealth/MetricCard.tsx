import { FC } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  color: string;
}

export const MetricCard: FC<MetricCardProps> = ({
  label,
  value,
  color,
}) => (
  <div className="text-center">
    <div className={`text-2xl font-bold ${color}`}>{value}</div>
    <div className="text-xs text-gray-600 mt-1">{label}</div>
  </div>
);