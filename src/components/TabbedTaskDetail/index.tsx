import { FC, lazy, Suspense, useState } from 'react';
import { TabbedTaskDetailProps } from './types';
import { LoadingSpinner } from './LoadingSpinner';
import { Tabs, TabsContent, TabsList, TabsTrigger, Badge, Button } from "../../lib/ui-lib";
import { FileText, Code, Layers3, Clock, Hash, Target, Copy, ExternalLink } from 'lucide-react';

const SummaryView = lazy(() => import('./SummaryView').then(m => ({ default: m.SummaryView })));
const DetailedView = lazy(() => import('./DetailedView').then(m => ({ default: m.DetailedView })));
const JSONView = lazy(() => import('./JSONView').then(m => ({ default: m.JSONView })));

export const TabbedTaskDetail: FC<TabbedTaskDetailProps> = ({ task }) => {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('taskModal-activeTab') || 'summary';
    }
    return 'summary';
  });

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('taskModal-activeTab', value);
    }
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      critical: 'text-red-600 bg-red-50 border-red-200',
      high: 'text-orange-600 bg-orange-50 border-orange-200',
      medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      low: 'text-green-600 bg-green-50 border-green-200'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(task.taskId);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Clean Header Section */}
      <div className="px-6 py-4 border-b">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 border border-gray-200 rounded-full">
                <Hash className="w-3 h-3 text-gray-500" />
                <span className="text-sm font-mono text-gray-600">{task.taskId}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5 ml-1 hover:bg-gray-200"
                  onClick={copyToClipboard}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
              
              <Badge className={`${getPriorityColor(task.priority)} border`}>
                {task.priority} priority
              </Badge>

              {task.estimatedHours && (
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Clock className="w-3 h-3" />
                  <span>{task.estimatedHours}h</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {task.tags?.map((tag: string) => (
                <Badge key={tag} variant="secondary" className="text-xs bg-gray-100 text-gray-700 border-gray-200">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {task.testCoverage !== undefined && (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
                task.testCoverage >= 95 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : task.testCoverage >= 80
                  ? 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                <Target className="w-4 h-4" />
                <span>{task.testCoverage}% coverage</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modern Tab Navigation */}
      <Tabs value={activeTab} onValueChange={handleTabChange} className="flex-1 flex flex-col">
        <div className="px-6 py-2 border-b">
          <TabsList className="h-auto p-1 bg-gray-100">
            <TabsTrigger 
              value="summary" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Summary
            </TabsTrigger>
            <TabsTrigger 
              value="detailed"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm"
            >
              <Layers3 className="w-4 h-4" />
              Detailed
            </TabsTrigger>
            <TabsTrigger 
              value="json"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm"
            >
              <Code className="w-4 h-4" />
              JSON
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Clean Content Area */}
        <div className="flex-1 overflow-y-auto bg-white">
          <div className="p-6">
            <Suspense fallback={
              <div className="flex items-center justify-center h-64">
                <LoadingSpinner />
              </div>
            }>
              <TabsContent value="summary" className="mt-0 animate-in fade-in-50 duration-200">
                <div className="prose max-w-none">
                  <SummaryView task={task} />
                </div>
              </TabsContent>
              
              <TabsContent value="detailed" className="mt-0 animate-in fade-in-50 duration-200">
                <div className="prose max-w-none">
                  <DetailedView task={task} />
                </div>
              </TabsContent>
              
              <TabsContent value="json" className="mt-0 animate-in fade-in-50 duration-200">
                <div className="bg-gray-50 rounded-lg p-4 border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-600">Raw JSON Data</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-gray-300 text-gray-700 hover:bg-gray-100"
                      onClick={() => navigator.clipboard.writeText(JSON.stringify(task, null, 2))}
                    >
                      <Copy className="w-3 h-3 mr-2" />
                      Copy
                    </Button>
                  </div>
                  <div className="font-mono text-sm text-gray-700">
                    <JSONView task={task} />
                  </div>
                </div>
              </TabsContent>
            </Suspense>
          </div>
        </div>
      </Tabs>
    </div>
  );
};