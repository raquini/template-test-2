import { FC } from 'react';

interface BoardHeaderProps {
  name: string;
  description?: string;
}

export const BoardHeader: FC<BoardHeaderProps> = ({ name, description }) => (
  <div className="px-4 py-3 bg-white border-b">
    <h1 className="text-xl font-semibold text-gray-800">
      {name}
    </h1>
    {description && (
      <p className="text-sm text-gray-600 mt-1">
        {description}
      </p>
    )}
  </div>
);