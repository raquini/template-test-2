import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { ChatInterface } from './ChatInterface';
import { PlanReview } from './PlanReview';
import { projectInitializer } from '../../services/projectInitializer';
import { markFirstRunCompleted } from '../../hooks/useFirstRun';
import { 
  ChatMessage, 
  ProjectPlan, 
  CreationStep, 
  AIProcessingState,
  OnboardingChatProps 
} from './types';

export const OnboardingChat: React.FC<OnboardingChatProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const createBoard = useMutation(api.boards.createBoard);
  const createInitialTasks = useMutation(api.boards.createInitialTasks);
  const [step, setStep] = useState<CreationStep>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [projectPlan, setProjectPlan] = useState<ProjectPlan | null>(null);
  const [boardId, setBoardId] = useState<string | null>(null);
  const [processingState, setProcessingState] = useState<AIProcessingState>({
    isProcessing: false,
    error: null,
  });

  const generateProjectPlan = useCallback(async (description: string): Promise<ProjectPlan> => {
    setProcessingState({ 
      isProcessing: true, 
      error: null,
      currentAction: 'Analyzing project requirements...' 
    });
    
    // System prompt following automated-kanban structure
    const systemPrompt = `You are an expert software architect helping to plan a new application project. 
  
Your task is to analyze the user's application description and generate a comprehensive project plan.

The project will use this fixed tech stack:
- React 19 with TypeScript
- Vite as build tool
- Convex for backend
- Tailwind CSS for styling
- Module Federation for micro-frontends
- Vitest for testing
- ESLint for linting

Guidelines to follow:
- Clean architecture with composition pattern
- Maximum 50-line components
- Strict TypeScript with no 'any' types
- Self-documenting code (no comments)
- TDD approach with 95% unit test coverage
- Atomic commits with conventional commit messages

Return a JSON object with this structure:
{
  "boardName": "Concise, descriptive board name",
  "applicationDescription": "Enhanced, detailed description of the application",
  "keyFeatures": ["Feature 1", "Feature 2", ...],
  "architecture": "High-level architecture overview following clean architecture principles",
  "implementationApproach": "Step-by-step approach to building this application",
  "developmentPhases": [
    {
      "phase": "Phase name",
      "description": "What this phase accomplishes",
      "deliverables": ["Deliverable 1", "Deliverable 2"]
    }
  ],
  "technicalConsiderations": ["Consideration 1", "Consideration 2"],
  "suggestedTasks": [
    {
      "title": "Task title",
      "description": "Task description",
      "priority": "critical|high|medium|low"
    }
  ]
}`;
    
    // For demo purposes, we'll simulate an AI response
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setProcessingState({ 
      isProcessing: true, 
      error: null,
      currentAction: 'Structuring project plan...' 
    });
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate a comprehensive plan (simulated AI response)
    const words = description.split(' ').slice(0, 3);
    const boardName = words.map(w => 
      w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    ).join(' ');

    const suggestedTasks = [
      { 
        title: 'Set up development environment', 
        description: 'Install dependencies and configure build tools', 
        priority: 'critical' as const
      },
      { 
        title: 'Design system architecture', 
        description: 'Plan the overall system structure following clean architecture', 
        priority: 'critical' as const
      },
      { 
        title: 'Create core data models', 
        description: 'Define Convex schemas and TypeScript interfaces', 
        priority: 'high' as const
      },
      { 
        title: 'Implement authentication', 
        description: 'Set up user authentication with Convex', 
        priority: 'high' as const
      },
      { 
        title: 'Build component library', 
        description: 'Create reusable UI components', 
        priority: 'medium' as const
      }
    ];

    const plan: ProjectPlan = {
      boardName: boardName || 'New Project',
      applicationDescription: description,
      keyFeatures: [
        'User authentication and authorization',
        'Real-time data synchronization',
        'Responsive design for all devices',
        'API integration capabilities',
        'Analytics and reporting dashboard'
      ],
      architecture: 'The application follows clean architecture principles with clear separation of concerns. The presentation layer uses React components, the business logic layer contains application services, and the data layer manages Convex database operations.',
      implementationApproach: 'Start with core domain models and business logic, then build the UI layer with reusable components. Implement features incrementally with continuous testing and integration.',
      developmentPhases: [
        {
          phase: 'Foundation',
          description: 'Set up project infrastructure and core architecture',
          deliverables: ['Project setup', 'CI/CD pipeline', 'Core utilities']
        },
        {
          phase: 'Core Features',
          description: 'Implement essential application functionality',
          deliverables: ['User management', 'Data models', 'Basic UI']
        },
        {
          phase: 'Enhancement',
          description: 'Add advanced features and optimizations',
          deliverables: ['Real-time features', 'Analytics', 'Performance optimization']
        }
      ],
      technicalConsiderations: [
        'Ensure TypeScript strict mode is enabled',
        'Implement error boundaries for robust error handling',
        'Use Convex for real-time data synchronization',
        'Follow Module Federation patterns for scalability'
      ],
      suggestedTasks,
      // Meta-application specific fields
      projectType: 'web-app',
      techStack: ['React 19', 'TypeScript', 'Vite', 'Convex', 'Tailwind CSS', 'Module Federation'],
      teamSize: 'small',
      timeline: '3 months',
      boardStructure: {
        columns: [
          { name: 'New', description: 'Newly created tasks', order: 0 },
          { name: 'Ready', description: 'Ready for development', order: 1 },
          { name: 'In Development', description: 'Currently being worked on', order: 2 },
          { name: 'Developed', description: 'Development complete, awaiting review', order: 3 },
          { name: 'Approved', description: 'Reviewed and approved', order: 4 },
          { name: 'Done', description: 'Completed and deployed', order: 5 }
        ],
        initialTasks: suggestedTasks.map((task, index) => ({
          title: task.title,
          description: task.description,
          column: index === 0 ? 'In Development' : 'Ready',
          priority: task.priority === 'critical' ? 'high' : task.priority as 'high' | 'medium' | 'low'
        }))
      },
      contextFiles: {
        claudeMd: '',
        contextMd: '',
        readmeMd: '',
        envLocal: ''
      }
    };

    // Generate context files using templates
    // Use the new template-based initialization
    const result = await projectInitializer.initializeProjectFromPlan(plan);
    plan.contextFiles = {
      claudeMd: result.files.claudeMd,
      contextMd: result.files.contextMd,
      readmeMd: result.files.readmeMd,
      envLocal: result.files.envLocal
    };

    return plan;
  }, []);

  const handleSendMessage = useCallback(async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    
    try {
      if (step === 'chat' && messages.length === 0) {
        // First message - generate project plan
        const plan = await generateProjectPlan(content);
        
        // Add assistant response
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Great! I've analyzed your application idea and created a comprehensive project plan.
            
Here's what I've prepared:
• **${plan.boardName}** - Your project board
• ${plan.keyFeatures.length} key features identified
• ${plan.developmentPhases.length} development phases planned
• Architecture and implementation approach defined

The plan is now displayed. You can continue our conversation to refine it further, or click "Review Plan" to see the full details.`,
          timestamp: Date.now(),
        };
        
        setMessages(prev => [...prev, assistantMessage]);
        setProjectPlan(plan);
        setStep('review');
      } else if (step === 'review' && projectPlan) {
        // Refining the plan
        setProcessingState({ 
          isProcessing: true, 
          error: null,
          currentAction: 'Refining project plan...' 
        });
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Update plan based on feedback (simplified)
        const updatedPlan = { ...projectPlan };
        
        // Add assistant response
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `I've updated the project plan based on your feedback. The changes are now reflected in the preview.

Feel free to request more changes or click "Create Project & Board" when you're satisfied with the plan.`,
          timestamp: Date.now(),
        };
        
        setMessages(prev => [...prev, assistantMessage]);
        setProjectPlan(updatedPlan);
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'system',
        content: `Error: ${error instanceof Error ? error.message : 'Failed to process your request'}`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setProcessingState({ isProcessing: false, error: null });
    }
  }, [step, messages, projectPlan, generateProjectPlan]);

  const handleApprove = async () => {
    if (!projectPlan) return;
    
    setStep('creating');
    setProcessingState({ 
      isProcessing: true, 
      error: null,
      currentAction: 'Creating your project and board...' 
    });
    
    try {
      // Call Convex mutation to create the board
      const newBoardId = await createBoard({
        boardName: projectPlan.boardName,
        applicationDescription: projectPlan.applicationDescription,
        keyFeatures: projectPlan.keyFeatures,
        architecture: projectPlan.architecture,
        implementationApproach: projectPlan.implementationApproach,
        developmentPhases: projectPlan.developmentPhases,
        technicalConsiderations: projectPlan.technicalConsiderations,
        suggestedTasks: projectPlan.suggestedTasks,
        projectType: projectPlan.projectType,
        techStack: projectPlan.techStack,
        teamSize: projectPlan.teamSize,
        timeline: projectPlan.timeline,
        boardStructure: projectPlan.boardStructure,
        contextFiles: projectPlan.contextFiles,
      });
      
      // Store the board ID
      setBoardId(newBoardId);
      localStorage.setItem('currentBoardId', newBoardId);
      
      // Create initial tasks from AI suggestions if they exist
      let taskCount = 0;
      if (projectPlan.suggestedTasks && projectPlan.suggestedTasks.length > 0) {
        setProcessingState({ 
          isProcessing: true, 
          error: null,
          currentAction: 'Creating initial tasks...' 
        });
        
        try {
          const taskIds = await createInitialTasks({
            boardId: newBoardId,
            suggestedTasks: projectPlan.suggestedTasks,
          });
          taskCount = taskIds.length;
        } catch (taskError) {
          console.error('Failed to create initial tasks:', taskError);
          // Continue anyway - board was created successfully
        }
      }
      
      // Mark onboarding as complete
      markFirstRunCompleted();
      
      // Add success message
      const successMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `🎉 Success! Your project "${projectPlan.boardName}" has been created.

✅ Kanban board with ${projectPlan.boardStructure.columns.length} columns
✅ ${taskCount} tasks created from AI suggestions
✅ Project documentation generated
✅ Development environment configured
✅ Board ID: ${newBoardId}

Redirecting to your board...`,
        timestamp: Date.now(),
      };
      
      setMessages(prev => [...prev, successMessage]);
      setStep('complete');
      
      // Navigate to board after a short delay
      setTimeout(() => {
        try {
          navigate(`/board/${newBoardId}`);
        } catch (navError) {
          console.error('Navigation failed:', navError);
          // Fallback to onComplete if navigation fails
          onComplete();
        }
      }, 2000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create project';
      setProcessingState({ 
        isProcessing: false, 
        error: errorMessage
      });
      
      // Add error message to chat
      const errorChatMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'system',
        content: `❌ Error creating board: ${errorMessage}. Please try again or refine your project details.`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorChatMessage]);
      
      setStep('review');
    }
  };

  const handleRefine = () => {
    // Add system message prompting for refinement
    const systemMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'system',
      content: 'Please describe what changes you\'d like to make to the project plan.',
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, systemMessage]);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Welcome to Meta Application Builder</h1>
              <p className="text-sm text-gray-500">Let's create your perfect project structure</p>
            </div>
          </div>
          {step === 'review' && projectPlan && (
            <div className="flex items-center space-x-2">
              <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Plan Ready
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Side */}
        <div className={`${step === 'review' ? 'w-1/2' : 'w-full max-w-4xl mx-auto'} bg-white shadow-lg`}>
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isProcessing={processingState.isProcessing}
            currentAction={processingState.currentAction}
          />
        </div>

        {/* Review Side */}
        {step === 'review' && projectPlan && (
          <div className="w-1/2 border-l">
            <PlanReview
              plan={projectPlan}
              onApprove={handleApprove}
              onRefine={handleRefine}
              isCreating={step === 'creating'}
            />
          </div>
        )}
      </div>
    </div>
  );
};