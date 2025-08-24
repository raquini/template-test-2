import { FC } from 'react';

interface KeyPointSectionProps {
  icon: string;
  title: string;
  content: string;
  className?: string;
}

export const KeyPointSection: FC<KeyPointSectionProps> = ({ 
  icon, 
  title, 
  content, 
  className = '' 
}) => (
  <div className={`rounded-lg p-3 ${className}`}>
    <h4 className="text-sm font-semibold text-gray-300 mb-1 flex items-center gap-2">
      <span>{icon}</span>
      {title}
    </h4>
    <p className="text-sm text-gray-400 leading-relaxed">{content}</p>
  </div>
);