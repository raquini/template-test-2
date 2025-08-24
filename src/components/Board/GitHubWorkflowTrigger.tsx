import { FC, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from "../../lib/ui-lib";

export const GitHubWorkflowTrigger: FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<any>(null);
  
  const pendingTasks = useQuery(api.autoTrigger.getTasksPendingWorkflow) || [];
  const processPendingWorkflows = useMutation(api.autoTrigger.processPendingWorkflows);
  const config = useQuery(api.autoTrigger.getAutoTriggerConfig);
  
  const handleTrigger = async () => {
    setIsProcessing(true);
    setResults(null);
    
    try {
      const result = await processPendingWorkflows();
      setResults(result);
    } catch (error) {
      console.error('Failed to process workflows:', error);
      setResults({ error: error instanceof Error ? error.message : 'Unknown error' });
    } finally {
      setIsProcessing(false);
    }
  };
  
  if (!config?.enabled) {
    return null;
  }
  
  return (
    <Card className="fixed bottom-4 right-4 max-w-sm shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">GitHub PR Creation</CardTitle>
          {pendingTasks.length > 0 && (
            <Badge variant="destructive">
              {pendingTasks.length} pending
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {config.note && (
          <p className="text-xs text-muted-foreground mb-3">{config.note}</p>
        )}
      
      {pendingTasks.length > 0 ? (
        <>
          <Button
            onClick={handleTrigger}
            disabled={isProcessing}
            variant="default"
            className="w-full px-4 py-2"
          >
            {isProcessing ? 'Processing...' : `Create ${pendingTasks.length} PR${pendingTasks.length > 1 ? 's' : ''}`}
          </Button>
          
          <div className="mt-2 text-xs text-muted-foreground">
            Tasks pending PR:
            <ul className="mt-1">
              {pendingTasks.map((task: any) => (
                <li key={task._id}>• {task.taskId}</li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">No tasks pending PR creation</p>
      )}
      
      {results && (
        <div className="mt-3 p-2 bg-muted rounded text-xs">
          {results.error ? (
            <p className="text-destructive">Error: {results.error}</p>
          ) : (
            <>
              <p className="font-semibold">Processed {results.processed} task(s)</p>
              {results.results?.map((r: any, i: number) => (
                <div key={i} className="mt-1">
                  {r.success ? (
                    <p className="text-green-600">✓ PR created: {r.prUrl}</p>
                  ) : (
                    <p className="text-destructive">✗ Failed: {r.error}</p>
                  )}
                </div>
              ))}
            </>
          )}
        </div>
      )}
      </CardContent>
    </Card>
  );
};