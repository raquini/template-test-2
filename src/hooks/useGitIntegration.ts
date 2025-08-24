import { useState, useCallback } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import { executeGitWorkflow, GitWorkflowResult } from '../utils/gitExecutor';

interface GitIntegrationState {
  isProcessing: boolean;
  currentStep: string;
  error: string | null;
  result: GitWorkflowResult | null;
}

export function useGitIntegration() {
  const [state, setState] = useState<GitIntegrationState>({
    isProcessing: false,
    currentStep: '',
    error: null,
    result: null
  });

  const onTaskApproved = useMutation(api.gitIntegration.onTaskApproved);
  const updateGitWorkflowStep = useMutation(api.gitIntegration.updateGitWorkflowStep);
  const completeGitWorkflow = useMutation(api.gitIntegration.completeGitWorkflow);

  const executeGitIntegration = useCallback(async (taskId: Id<'tasks'>) => {
    setState({
      isProcessing: true,
      currentStep: 'Initializing Git workflow...',
      error: null,
      result: null
    });

    try {
      const workflow = await onTaskApproved({ taskId });
      
      setState(prev => ({ ...prev, currentStep: 'Creating branch...' }));
      await updateGitWorkflowStep({
        taskId,
        stepName: 'create_branch',
        status: 'in_progress'
      });
      
      const result = await executeGitWorkflow(
        workflow.taskDetails.id,
        workflow.taskDetails.title,
        workflow.taskDetails.priority,
        workflow.version
      );
      
      if (result.success) {
        await updateGitWorkflowStep({
          taskId,
          stepName: 'create_branch',
          status: 'success',
          message: `Branch created: ${result.branchName}`,
          details: { branchName: result.branchName }
        });
        
        setState(prev => ({ ...prev, currentStep: 'Committing changes...' }));
        await updateGitWorkflowStep({
          taskId,
          stepName: 'commit_changes',
          status: 'success',
          message: `Commit created: ${result.commitHash}`,
          details: { commitHash: result.commitHash }
        });
        
        setState(prev => ({ ...prev, currentStep: 'Pushing to remote...' }));
        await updateGitWorkflowStep({
          taskId,
          stepName: 'push_branch',
          status: 'success',
          message: 'Branch pushed to remote'
        });
        
        setState(prev => ({ ...prev, currentStep: 'Merging to main...' }));
        await updateGitWorkflowStep({
          taskId,
          stepName: 'merge_to_main',
          status: 'success',
          message: 'Merged to main branch'
        });
        
        setState(prev => ({ ...prev, currentStep: 'Creating tag...' }));
        await updateGitWorkflowStep({
          taskId,
          stepName: 'create_tag',
          status: 'success',
          message: `Tag created: ${result.tagName}`,
          details: { tagName: result.tagName }
        });
        
        setState(prev => ({ ...prev, currentStep: 'Cleaning up...' }));
        await updateGitWorkflowStep({
          taskId,
          stepName: 'cleanup',
          status: 'success',
          message: 'Cleanup completed'
        });
        
        await completeGitWorkflow({
          taskId,
          success: true,
          gitIntegration: {
            branch: result.branchName,
            mergeCommit: result.commitHash,
            tag: result.tagName,
            version: workflow.version
          }
        });
        
        setState({
          isProcessing: false,
          currentStep: '',
          error: null,
          result
        });
        
        return { success: true, result };
      } else {
        throw new Error(result.error || 'Git workflow failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      setState({
        isProcessing: false,
        currentStep: '',
        error: errorMessage,
        result: null
      });
      
      await completeGitWorkflow({
        taskId,
        success: false,
        error: errorMessage
      });
      
      return { success: false, error: errorMessage };
    }
  }, [onTaskApproved, updateGitWorkflowStep, completeGitWorkflow]);

  const triggerGitWorkflow = useCallback(async (taskId: Id<'tasks'>) => {
    if (typeof window === 'undefined') {
      console.error('Git workflow can only be triggered from the client side');
      return { success: false, error: 'Client-side only operation' };
    }
    
    return executeGitIntegration(taskId);
  }, [executeGitIntegration]);

  return {
    triggerGitWorkflow,
    isProcessing: state.isProcessing,
    currentStep: state.currentStep,
    error: state.error,
    result: state.result
  };
}