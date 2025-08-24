import React, { Suspense, useState, useEffect, lazy } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger, Badge, Skeleton } from "../lib/ui-lib";
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ProjectFiles } from './ProjectFiles';

// Lazy load the KanbanBoard from the remote module
const KanbanBoard = lazy(() => import('automatedKanban/KanbanBoard'));

interface TabInterfaceProps {
  boardId: string;
  convexUrl: string;
}

export function TabInterface({ boardId, convexUrl }: TabInterfaceProps) {
  const [activeTab, setActiveTab] = useLocalStorage('meta-app-active-tab', 'kanban');
  const [isKanbanLoaded, setIsKanbanLoaded] = useState(false);
  const [kanbanError, setKanbanError] = useState<string | null>(null);
  const [taskCount, setTaskCount] = useState(0);
  
  // Set Kanban as loaded once the component mounts successfully
  useEffect(() => {
    if (activeTab === 'kanban' && !kanbanError) {
      setIsKanbanLoaded(true);
    }
  }, [activeTab, kanbanError]);

  const handleTaskClick = (taskId: string) => {
    // In future, this could navigate to task details or open a modal
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    // Track tab switches for analytics
  };

  // Simulate task count update (in real app, this would come from Convex)
  useEffect(() => {
    const interval = setInterval(() => {
      setTaskCount(prev => prev === 0 ? 7 : prev);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Tabs 
      value={activeTab} 
      onValueChange={handleTabChange}
      className="flex-1 flex flex-col h-full"
    >
      <div className="bg-white border-b">
        <TabsList className="w-full justify-start px-3 md:px-6 py-0 h-12 md:h-14 bg-transparent rounded-none overflow-x-auto">
          <TabsTrigger 
            value="kanban" 
            className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none h-full px-3 md:px-6 flex items-center gap-1 md:gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-sm md:text-base font-medium">Kanban Board</span>
            {taskCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {taskCount}
              </Badge>
            )}
          </TabsTrigger>
          
          <TabsTrigger 
            value="files" 
            className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none h-full px-3 md:px-6 flex items-center gap-1 md:gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-sm md:text-base font-medium">Project Files</span>
          </TabsTrigger>
          
          <TabsTrigger 
            value="preview" 
            className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none h-full px-3 md:px-6 flex items-center gap-1 md:gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-sm md:text-base font-medium">Application Preview</span>
            <Badge variant="outline" className="ml-2 text-xs">
              Coming Soon
            </Badge>
          </TabsTrigger>

          <div className="ml-auto flex items-center gap-2 pr-3 md:pr-6">
            <span className="text-xs md:text-sm text-gray-500 hidden lg:block">
              {activeTab === 'kanban' ? 'Managing Tasks' : 'Previewing Application'}
            </span>
            <div className={`w-2 h-2 rounded-full ${isKanbanLoaded ? 'bg-green-500' : 'bg-yellow-500'} animate-pulse`} />
          </div>
        </TabsList>
      </div>

      <div className="flex-1 overflow-hidden bg-gray-50">
        <TabsContent value="kanban" className="h-full m-0">
          <Suspense fallback={
            <div className="h-full p-8">
              <div className="space-y-4">
                <Skeleton className="h-8 w-64" />
                <div className="grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="space-y-3">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-32 w-full" />
                      <Skeleton className="h-32 w-full" />
                      <Skeleton className="h-32 w-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }>
            <ErrorBoundary 
              fallback={
                <div className="h-full flex items-center justify-center">
                  <div className="text-center p-8 bg-white rounded-lg shadow-sm">
                    <div className="text-red-500 text-4xl mb-4">⚠️</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to Load Kanban Board</h3>
                    <p className="text-gray-600 mb-4">{kanbanError || 'Unable to connect to the Kanban module'}</p>
                    <button 
                      onClick={() => window.location.reload()}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Reload Page
                    </button>
                  </div>
                </div>
              }
              onError={(error) => setKanbanError(error.message)}
            >
              <div className="h-full">
                <KanbanBoard 
                  boardId={boardId}
                  convexUrl={convexUrl}
                  onTaskClick={handleTaskClick}
                />
              </div>
            </ErrorBoundary>
          </Suspense>
        </TabsContent>

        <TabsContent value="files" className="h-full m-0">
          <div className="h-full p-6">
            <ProjectFiles />
          </div>
        </TabsContent>

        <TabsContent value="preview" className="h-full m-0">
          <div className="h-full flex flex-col">
            {/* Preview Header */}
            <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <select className="px-3 py-1.5 border rounded-md text-sm">
                  <option>Desktop (1920x1080)</option>
                  <option>Laptop (1366x768)</option>
                  <option>Tablet (768x1024)</option>
                  <option>Mobile (375x667)</option>
                </select>
                <button className="px-3 py-1.5 border rounded-md text-sm hover:bg-gray-50">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Preview Mode</span>
                <Badge variant="secondary">Development</Badge>
              </div>
            </div>

            {/* Preview Content */}
            <div className="flex-1 p-8 flex items-center justify-center">
              <div className="max-w-2xl text-center">
                <div className="mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Preview</h2>
                <p className="text-lg text-gray-600 mb-8">
                  This is where your application will be displayed in real-time as you develop it.
                  The preview will automatically update as tasks are completed in the Kanban board.
                </p>
                
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="p-4 bg-white rounded-lg shadow-sm border">
                    <div className="text-2xl mb-2">🎨</div>
                    <h3 className="font-semibold mb-1">Live Updates</h3>
                    <p className="text-sm text-gray-600">See changes instantly</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm border">
                    <div className="text-2xl mb-2">📱</div>
                    <h3 className="font-semibold mb-1">Responsive</h3>
                    <p className="text-sm text-gray-600">Test on any device</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm border">
                    <div className="text-2xl mb-2">🚀</div>
                    <h3 className="font-semibold mb-1">Hot Reload</h3>
                    <p className="text-sm text-gray-600">No refresh needed</p>
                  </div>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span>Preview functionality will be implemented in Task 100</span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </div>
    </Tabs>
  );
}

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode; onError?: (error: Error) => void },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Error boundary caught:', error);
    this.props.onError?.(error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}