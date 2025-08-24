import { FC } from 'react';
import { TaskFormSection } from './types';
import { Button } from "../../lib/ui-lib";

interface TaskFormTabsProps {
  activeSection: TaskFormSection;
  onSectionChange: (section: TaskFormSection) => void;
}

export const TaskFormTabs: FC<TaskFormTabsProps> = ({ 
  activeSection, 
  onSectionChange 
}) => {
  const sections: { key: TaskFormSection; label: string }[] = [
    { key: 'metadata', label: 'Basic Info' },
    { key: 'context', label: 'Context' }
  ];
  
  return (
    <div className="flex gap-4 mb-6 border-b">
      {sections.map(section => (
        <Button
          key={section.key}
          onClick={() => onSectionChange(section.key)}
          variant="ghost"
          className={`pb-2 px-1 ${
            activeSection === section.key 
              ? 'border-b-2 border-blue-500 text-blue-600' 
              : 'text-gray-600'
          }`}
        >
          {section.label}
        </Button>
      ))}
    </div>
  );
};