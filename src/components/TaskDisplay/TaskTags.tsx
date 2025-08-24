import { FC } from 'react';
import { TaskTagsProps } from './types';

export const TaskTags: FC<TaskTagsProps> = ({ tags }) => {
  if (!tags || tags.length === 0) return null;

  const getTagColor = (tag: string): string => {
    const colors: Record<string, string> = {
      frontend: 'bg-blue-100 text-blue-700',
      backend: 'bg-green-100 text-green-700',
      testing: 'bg-purple-100 text-purple-700',
      ui: 'bg-pink-100 text-pink-700',
      component: 'bg-indigo-100 text-indigo-700',
      convex: 'bg-yellow-100 text-yellow-700',
      mvp: 'bg-red-100 text-red-700',
      task: 'bg-gray-100 text-gray-700'
    };
    
    return colors[tag.toLowerCase()] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="flex flex-wrap gap-1 mt-2">
      {tags.slice(0, 4).map((tag, index) => (
        <span
          key={`${tag}-${index}`}
          className={`px-2 py-0.5 text-xs rounded-full ${getTagColor(tag)}`}
        >
          {tag}
        </span>
      ))}
      {tags.length > 4 && (
        <span className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-700">
          +{tags.length - 4}
        </span>
      )}
    </div>
  );
};