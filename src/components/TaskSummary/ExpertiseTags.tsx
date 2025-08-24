import { FC } from 'react';

interface ExpertiseTagsProps {
  tags: string[];
}

export const ExpertiseTags: FC<ExpertiseTagsProps> = ({ tags }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((expertise, index) => (
      <span
        key={index}
        className="px-2 py-1 bg-indigo-950/50 text-indigo-400 border border-indigo-800 rounded-md text-xs font-medium"
      >
        {expertise}
      </span>
    ))}
  </div>
);