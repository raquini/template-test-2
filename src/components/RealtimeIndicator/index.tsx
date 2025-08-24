import { FC } from 'react';
import { RealtimeIndicatorProps } from './types';

export const RealtimeIndicator: FC<RealtimeIndicatorProps> = ({
  isConnected,
  activeUserCount,
  lastSync,
}) => {
  const getStatusColor = (): string => {
    return isConnected ? 'bg-green-500' : 'bg-red-500';
  };

  const getStatusText = (): string => {
    if (!isConnected) return 'Offline';
    if (activeUserCount > 1) return `${activeUserCount} users online`;
    return 'Connected';
  };

  const formatLastSync = (): string => {
    if (!lastSync) return '';
    const seconds = Math.floor((Date.now() - lastSync) / 1000);
    if (seconds < 5) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg shadow-sm">
      <div className="relative">
        <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
        {isConnected && (
          <div className={`absolute inset-0 w-2 h-2 rounded-full ${getStatusColor()} animate-ping`} />
        )}
      </div>
      
      <span className="text-sm font-medium text-gray-700">
        {getStatusText()}
      </span>
      
      {lastSync && (
        <span className="text-xs text-gray-500">
          • {formatLastSync()}
        </span>
      )}
    </div>
  );
};