import { FC, useEffect, useRef } from 'react';
import { useQuery, useAction } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export const AutoWorkflowProcessor: FC = () => {
  const pendingTasks = useQuery(api.autoTrigger.getTasksPendingWorkflow) || [];
  const processPendingWorkflows = useAction(api.autoTrigger.processPendingWorkflows);
  const processingRef = useRef(false);
  const lastProcessedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const processWorkflows = async () => {
      // Prevent concurrent processing
      if (processingRef.current) {
        return;
      }

      // Check if there are new pending tasks
      const newTasks = pendingTasks.filter(
        task => !lastProcessedRef.current.has(task._id)
      );

      if (newTasks.length === 0) {
        return;
      }

      processingRef.current = true;

      try {
        const result = await processPendingWorkflows();
        
        
        // Update the processed set
        pendingTasks.forEach(task => {
          lastProcessedRef.current.add(task._id);
        });

        // Show notification if PRs were created
        if (result.processed > 0) {
          const successCount = result.results.filter((r: any) => r.success).length;
          const failCount = result.results.filter((r: any) => !r.success).length;
          
          let message = `✅ Processed ${result.processed} task(s)`;
          if (successCount > 0) {
            message += `\n${successCount} PR(s) created successfully`;
          }
          if (failCount > 0) {
            message += `\n${failCount} task(s) failed`;
          }
          
          // Log to console for visibility
          
          // Show browser notification if available
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('GitHub Workflow Complete', {
              body: message,
              icon: '/favicon.ico'
            });
          }
        }
      } catch (error) {
        console.error('[AUTO-PROCESSOR] Failed to process workflows:', error);
      } finally {
        processingRef.current = false;
      }
    };

    // Process immediately when new tasks appear
    if (pendingTasks.length > 0) {
      processWorkflows();
    }

    // Set up polling interval (check every 2 seconds)
    const interval = setInterval(() => {
      if (pendingTasks.length > 0) {
        processWorkflows();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [pendingTasks, processPendingWorkflows]);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Render nothing - this is a background processor
  return null;
};