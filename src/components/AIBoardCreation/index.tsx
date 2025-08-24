import { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../lib/ui-lib";
import { useAction, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { ChatInterface } from './ChatInterface';
import { PlanReview } from './PlanReview';
import { 
  AIBoardCreationProps, 
  ChatMessage, 
  ProjectPlan, 
  CreationStep,
  AIProcessingState 
} from './types';

export const AIBoardCreation = ({ isOpen, onClose }: AIBoardCreationProps) => {
  const [step, setStep] = useState<CreationStep>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [projectPlan, setProjectPlan] = useState<ProjectPlan | null>(null);
  const [processingState, setProcessingState] = useState<AIProcessingState>({
    isProcessing: false,
    error: null,
    retryCount: 0,
  });
  
  const analyzeDescription = useAction(api.aiProcessing.analyzeApplicationDescription);
  const searchPatterns = useAction(api.aiProcessing.searchExistingPatterns);
  const createBoard = useMutation(api.boards.createBoard);
  const createBoardWithRepo = useAction(api.boards.createBoardWithRepository);
  
  const handleSendMessage = useCallback(async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    
    // Start processing
    setProcessingState({ isProcessing: true, error: null, retryCount: 0 });
    
    try {
      // Check if we're refining an existing plan
      if (step === 'review' && projectPlan) {
        // Build refinement context
        const refinementPrompt = `
The user has an existing project plan and wants to refine it. Here's the current plan:

Board Name: ${projectPlan.boardName}
Description: ${projectPlan.applicationDescription}
Key Features: ${projectPlan.keyFeatures.join(', ')}
Architecture: ${projectPlan.architecture}
Implementation Approach: ${projectPlan.implementationApproach}

User's refinement request: ${content}

Please update the project plan based on this feedback, maintaining all existing structure but incorporating the requested changes.`;
        
        // Analyze refinement request
        const result = await analyzeDescription({
          description: refinementPrompt,
          existingContext: messages.slice(-10).map(m => `${m.role}: ${m.content}`).join('\n'),
        });
        
        if (result.success && result.projectPlan) {
          // Add assistant message
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: `I've updated the project plan based on your feedback. The changes are now reflected in the preview on the right. Feel free to request more changes or click "Create Board" when you're satisfied.`,
            timestamp: Date.now(),
          };
          setMessages(prev => [...prev, assistantMessage]);
          setProjectPlan(result.projectPlan);
        } else {
          throw new Error(result.error || 'Failed to refine project plan');
        }
      } else {
        // Initial project plan creation
        // Search for existing patterns
        const patternsResult = await searchPatterns({ query: content });
        
        // Analyze with AI
        const result = await analyzeDescription({
          description: content,
          existingContext: patternsResult.patterns.join('\n'),
        });
        
        if (result.success && result.projectPlan) {
          // Add assistant message
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: `Great! I've analyzed your application idea and created a comprehensive project plan. 
            
Here's what I've prepared:
• **${result.projectPlan.boardName}** - Your project board
• ${result.projectPlan.keyFeatures.length} key features identified
• ${result.projectPlan.developmentPhases.length} development phases planned
• Architecture and implementation approach defined

The plan is now displayed. You can continue our conversation to refine it further.`,
            timestamp: Date.now(),
          };
          setMessages(prev => [...prev, assistantMessage]);
          setProjectPlan(result.projectPlan);
          
          // Auto-advance to review after a short delay
          setTimeout(() => setStep('review'), 1500);
        } else {
          throw new Error(result.error || 'Failed to generate project plan');
        }
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I encountered an issue while ${step === 'review' ? 'refining' : 'analyzing'} your ${step === 'review' ? 'changes' : 'application description'}. ${
          error instanceof Error ? error.message : 'Please try again.'
        }`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
      setProcessingState(prev => ({ 
        ...prev, 
        error: error instanceof Error ? error.message : 'Unknown error',
      }));
    } finally {
      setProcessingState(prev => ({ ...prev, isProcessing: false }));
    }
  }, [analyzeDescription, searchPatterns, step, projectPlan, messages]);
  
  const handleConfirmPlan = useCallback(async (plan: ProjectPlan) => {
    setStep('creating');
    
    try {
      // Prepare the board data
      const boardData = {
        name: plan.boardName,
        description: plan.applicationDescription,
        applicationDescription: plan.applicationDescription,
        keyFeatures: plan.keyFeatures,
        architectureNotes: plan.architecture,
        developmentGuidelines: plan.implementationApproach,
        techStack: [
          'React 19',
          'TypeScript',
          'Vite',
          'Convex',
          'Tailwind CSS',
          '../lib/ui-lib',
          'Vitest',
          'ESLint'
        ],
        githubOwner: plan.githubOwner,
        githubRepo: plan.githubRepo,
      };
      
      // Use the appropriate mutation based on whether GitHub is connected
      if (plan.githubOwner && plan.githubRepo) {
        const result = await createBoardWithRepo(boardData);
        
        if (!result.success) {
          throw new Error(result.message || 'Failed to create board with repository');
        }
        
        // Check if there's a warning (board created but repo failed)
        if (result.warning) {
          // Parse the error message for better user experience
          let warningMessage = result.warning;
          if (result.warning.includes('name already exists')) {
            warningMessage = `The GitHub repository "${plan.githubRepo}" already exists in your account.`;
          } else if (result.warning.includes('422')) {
            warningMessage = `Could not create GitHub repository "${plan.githubRepo}". It may already exist or the name may be invalid.`;
          }
          
          // Show alert to user about the warning
          alert(`✅ Board created successfully!\n\n⚠️ GitHub Repository: ${warningMessage}\n\nYou can connect a different GitHub repository later from the board settings.`);
        }
      } else {
        await createBoard(boardData);
      }
      
      // Close the modal on success
      onClose();
    } catch (error) {
      console.error('Board creation error:', error);
      let errorMessage = error instanceof Error ? error.message : 'Failed to create board';
      
      // Improve error message for repository conflicts
      if (errorMessage.includes('is already connected to board')) {
        const match = errorMessage.match(/Repository (.+) is already connected to board: (.+)/);
        if (match) {
          errorMessage = `The GitHub repository "${match[1]}" is already connected to another board ("${match[2]}"). Please use a different repository name.`;
        }
      }
      
      setProcessingState({
        isProcessing: false,
        error: errorMessage,
        retryCount: 0,
      });
      setStep('review');
    }
  }, [createBoard, createBoardWithRepo, onClose]);
  
  const handleBack = useCallback(() => {
    setStep('chat');
  }, []);
  
  const handleClose = useCallback(() => {
    // Reset state when closing
    setStep('chat');
    setMessages([]);
    setProjectPlan(null);
    setProcessingState({ isProcessing: false, error: null, retryCount: 0 });
    onClose();
  }, [onClose]);
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-[90vw] w-[1600px] max-h-[90vh] bg-white">
        <DialogHeader>
          <DialogTitle>
            {step === 'chat' ? 'Describe Your Application' : 
             step === 'review' ? 'Review & Refine Project Plan' : 
             'Creating Your Board...'}
          </DialogTitle>
          <DialogDescription>
            {step === 'chat' ? 
              'Tell me about your application idea, and I\'ll help create a comprehensive project plan.' :
             step === 'review' ? 
              'Review the generated plan and continue chatting to refine it. The plan will update as we discuss changes.' :
              'Setting up your project board with AI-optimized context...'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto max-h-[75vh]">
          {step === 'chat' && (
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isProcessing={processingState.isProcessing}
            />
          )}
          
          {step === 'review' && projectPlan && (
            <div className="flex gap-6 h-full">
              <div className="w-1/2 border-r pr-6 h-full flex flex-col">
                <div className="mb-2">
                  <h3 className="text-sm font-semibold text-muted-foreground">Continue Refining</h3>
                </div>
                <ChatInterface
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  isProcessing={processingState.isProcessing}
                />
              </div>
              <div className="w-1/2 pl-6 h-full flex flex-col">
                <div className="mb-2">
                  <h3 className="text-sm font-semibold text-muted-foreground">Project Plan Preview</h3>
                </div>
                {processingState.error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-800">❌ {processingState.error}</p>
                  </div>
                )}
                <PlanReview
                  plan={projectPlan}
                  onConfirm={handleConfirmPlan}
                  onBack={handleBack}
                  isCreating={false}
                />
              </div>
            </div>
          )}
          
          {step === 'creating' && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Creating your board...</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};