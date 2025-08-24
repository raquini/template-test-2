import { FC, useState } from 'react';
import { Id } from '../../../convex/_generated/dataModel';
import { useGitIntegration } from '../../hooks/useGitIntegration';
import { Button } from "../../lib/ui-lib";

interface GitWorkflowButtonProps {
  taskId: Id<'tasks'>;
  taskTitle: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const GitWorkflowButton: FC<GitWorkflowButtonProps> = ({
  taskId,
  taskTitle,
  onSuccess,
  onError
}) => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { triggerGitWorkflow, isProcessing, currentStep, error } = useGitIntegration();

  const handleTriggerWorkflow = async () => {
    const result = await triggerGitWorkflow(taskId);
    
    if (result.success) {
      setShowConfirmation(false);
      if (onSuccess) onSuccess();
    } else {
      if (onError) onError(result.error || 'Git workflow failed');
    }
  };

  if (isProcessing) {
    return (
      <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
        <div className="flex-1">
          <p className="text-sm font-medium text-blue-900">Processing Git Workflow</p>
          <p className="text-xs text-blue-700">{currentStep}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-sm font-medium text-red-900">Git Workflow Failed</p>
        <p className="text-xs text-red-700 mt-1">{error}</p>
        <Button
          onClick={() => setShowConfirmation(true)}
          variant="destructive"
          size="sm"
          className="mt-2 px-3 py-1 text-xs"
        >
          Retry
        </Button>
      </div>
    );
  }

  if (showConfirmation) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm font-medium text-yellow-900 mb-2">
          Trigger Git Workflow?
        </p>
        <p className="text-xs text-yellow-700 mb-3">
          This will create a branch, commit changes, merge to main, and create a version tag for:
        </p>
        <p className="text-xs font-mono bg-yellow-100 p-2 rounded mb-3">{taskTitle}</p>
        <div className="flex gap-2">
          <Button
            onClick={handleTriggerWorkflow}
            variant="default"
            size="sm"
            className="px-3 py-1 text-xs bg-green-600 text-white hover:bg-green-700"
          >
            Confirm & Execute
          </Button>
          <Button
            onClick={() => setShowConfirmation(false)}
            variant="secondary"
            size="sm"
            className="px-3 py-1 text-xs"
          >
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Button
      onClick={() => setShowConfirmation(true)}
      variant="default"
      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
    >
      🚀 Trigger Git Workflow
    </Button>
  );
};