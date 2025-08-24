import { FC, useEffect, useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export const AutoTriggerStatus: FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const pendingTasks = useQuery(api.autoTrigger.getTasksPendingWorkflow) || [];
  const config = useQuery(api.autoTrigger.getAutoTriggerConfig);
  
  useEffect(() => {
    if (pendingTasks.length > 0) {
      setIsProcessing(true);
      const timer = setTimeout(() => setIsProcessing(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [pendingTasks]);
  
  if (!config?.enabled) {
    return null;
  }
  
  if (pendingTasks.length === 0 && !isProcessing) {
    return null;
  }
  
  return (
    <div className="fixed bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 max-w-sm animate-pulse">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-ping absolute"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">
            Auto-Trigger Active
          </p>
          <p className="text-xs text-gray-600">
            {pendingTasks.length > 0 
              ? `Processing ${pendingTasks.length} task${pendingTasks.length > 1 ? 's' : ''}...`
              : 'Workflow complete'
            }
          </p>
        </div>
      </div>
    </div>
  );
};