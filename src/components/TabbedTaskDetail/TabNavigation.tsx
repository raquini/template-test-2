import { FC, useEffect, useRef } from 'react';
import { TabNavigationProps } from './types';
import { Button } from "../../lib/ui-lib";

export const TabNavigation: FC<TabNavigationProps> = ({ 
  tabs, 
  activeTab, 
  onTabChange 
}) => {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
      
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % tabs.length;
        onTabChange(tabs[nextIndex].id);
        tabRefs.current[nextIndex]?.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        onTabChange(tabs[prevIndex].id);
        tabRefs.current[prevIndex]?.focus();
      }
    };

    const activeElement = document.activeElement;
    if (tabRefs.current.includes(activeElement as HTMLButtonElement)) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, tabs, onTabChange]);

  return (
    <div className="flex border-b border-gray-200" role="tablist">
      {tabs.map((tab, index) => (
        <Button
          key={tab.id}
          ref={el => tabRefs.current[index] = el}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`tabpanel-${tab.id}`}
          id={`tab-${tab.id}`}
          onClick={() => onTabChange(tab.id)}
          variant="ghost"
          className={`px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            activeTab === tab.id
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.icon && <span className="mr-2">{tab.icon}</span>}
          {tab.label}
        </Button>
      ))}
    </div>
  );
};