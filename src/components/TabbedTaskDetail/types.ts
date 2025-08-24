export interface Tab {
  id: string;
  label: string;
  icon?: string;
}

export interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export interface TabContentProps {
  task: any;
}

export interface TabbedTaskDetailProps {
  task: any;
}

export interface JSONViewProps {
  task: any;
}

export interface DetailedViewProps {
  task: any;
}

export interface SummaryViewProps {
  task: any;
}

export interface CollapsibleSectionProps {
  title: string;
  icon?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export interface TabDropdownProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
}