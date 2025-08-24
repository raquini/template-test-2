import { FC, useState } from 'react';
import { CollapsibleSectionProps } from './types';
import { Button } from "../../lib/ui-lib";

export const CollapsibleSection: FC<CollapsibleSectionProps> = ({ 
  title, 
  icon, 
  defaultOpen = true, 
  children 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="ghost"
        className="w-full justify-between bg-gray-50 hover:bg-gray-100"
        aria-expanded={isOpen}
      >
        <span className="flex items-center font-medium text-gray-700">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </span>
        <svg 
          className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Button>
      {isOpen && (
        <div className="p-4 bg-white">
          {children}
        </div>
      )}
    </div>
  );
};