import { FC } from 'react';
import { ActiveUsersProps } from './types';

export const ActiveUsers: FC<ActiveUsersProps> = ({
  users,
  currentUserId,
}) => {
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRandomColor = (userId: string): string => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-yellow-500',
      'bg-indigo-500',
    ];
    const index = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  if (users.length === 0) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Active:</span>
      <div className="flex -space-x-2">
        {users.slice(0, 5).map(user => (
          <div
            key={user.userId}
            className={`
              w-8 h-8 rounded-full flex items-center justify-center
              text-white text-xs font-semibold
              ${getRandomColor(user.userId)}
              ${user.userId === currentUserId ? 'ring-2 ring-blue-400' : ''}
              ${user.isActive ? '' : 'opacity-50'}
            `}
            title={`${user.userName}${user.currentColumn ? ` - ${user.currentColumn}` : ''}`}
          >
            {getInitials(user.userName)}
          </div>
        ))}
        {users.length > 5 && (
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-semibold text-gray-700">
            +{users.length - 5}
          </div>
        )}
      </div>
    </div>
  );
};