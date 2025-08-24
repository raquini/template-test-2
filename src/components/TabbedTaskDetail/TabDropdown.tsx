import { FC, useState, useRef, useEffect } from 'react';
import { TabDropdownProps } from './types';
import { Button } from "../../lib/ui-lib";

export const TabDropdown: FC<TabDropdownProps> = ({ 
  tabs, 
  activeTab, 
  onChange 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="w-full justify-between"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span className="flex items-center">
          {activeTabData?.icon && <span className="mr-2">{activeTabData.icon}</span>}
          {activeTabData?.label}
        </span>
        <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Button>
      {isOpen && (
        <div className="absolute top-full mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          {tabs.map(tab => (
            <Button
              key={tab.id}
              onClick={() => {
                onChange(tab.id);
                setIsOpen(false);
              }}
              variant="ghost"
              className={`w-full justify-start ${
                activeTab === tab.id ? 'bg-blue-50 text-blue-600' : ''
              }`}
            >
              {tab.icon && <span className="mr-2">{tab.icon}</span>}
              {tab.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};