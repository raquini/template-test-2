import React, { useState } from 'react';
import { StepProps } from '../types';
import { useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { AIBoardCreationWrapper } from '../../AIBoardCreationWrapper';
import { aiIntegrationService } from '../../../services/aiIntegration';

export const BoardCreationStep: React.FC<StepProps> = ({ 
  projectInfo, 
  onNext, 
  onBack,
  onUpdate 
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [useAI, setUseAI] = useState(true);
  const [hasAPIKey, setHasAPIKey] = useState(false);
  const createBoard = useMutation(api.boards.createBoard);

  React.useEffect(() => {
    const checkAPIKey = async () => {
      const isValid = await aiIntegrationService.validateAPIKey();
      setHasAPIKey(isValid);
    };
    checkAPIKey();
  }, []);

  const handleManualCreateBoard = async () => {
    if (!projectInfo.name || !projectInfo.description) {
      setError('Missing project information');
      return;
    }

    setIsCreating(true);
    setError('');

    try {
      const boardId = await createBoard({
        name: projectInfo.name,
        description: projectInfo.description || '',
        columns: ['new_task', 'ready_for_development', 'in_development', 'developed', 'human_approved', 'done']
      });

      onUpdate({ boardId: boardId as any });
      onNext();
    } catch (err) {
      console.error('Failed to create board:', err);
      setError('Failed to create board. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleAIBoardCreated = (boardId: string) => {
    onUpdate({ boardId: boardId as any });
    onNext();
  };

  const handleAIError = (errorMessage: string) => {
    setError(errorMessage);
    setUseAI(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Creating Your Board
        </h2>
        <p className="text-gray-600">
          Let AI help you create a customized Kanban board based on your project details
        </p>
      </div>

      {useAI && hasAPIKey ? (
        <AIBoardCreationWrapper
          projectInfo={projectInfo}
          onBoardCreated={handleAIBoardCreated}
          onError={handleAIError}
        />
      ) : (
        <>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Your Project Summary
            </h3>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-600">Project Name:</span>
                <p className="text-gray-900 font-medium">{projectInfo.name}</p>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-600">Description:</span>
                <p className="text-gray-900">{projectInfo.description}</p>
              </div>
              
              {projectInfo.techStack && projectInfo.techStack.length > 0 && (
                <div>
                  <span className="text-sm font-medium text-gray-600">Tech Stack:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {projectInfo.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {projectInfo.teamSize && (
                <div>
                  <span className="text-sm font-medium text-gray-600">Team Size:</span>
                  <p className="text-gray-900 capitalize">
                    {projectInfo.teamSize.replace('-', ' ')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {!hasAPIKey && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-blue-800">
                  <p className="font-semibold mb-1">AI Board Generation Available!</p>
                  <p>
                    Configure your Anthropic API key to enable AI-powered board creation that generates 
                    relevant tasks based on your project description.
                  </p>
                  <button
                    onClick={() => setUseAI(true)}
                    className="mt-2 text-blue-600 hover:text-blue-700 underline font-medium"
                  >
                    Enable AI Creation
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-medium text-gray-900 mb-3">Board Structure</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {['New Task', 'Ready for Development', 'In Development', 'Developed', 'Human Approved', 'Done'].map((column) => (
                <div
                  key={column}
                  className="px-3 py-2 bg-gray-50 rounded-md text-sm font-medium text-gray-700 text-center"
                >
                  {column}
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-red-800">
                  <p className="font-semibold">Error creating board</p>
                  <p>{error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <button
              onClick={onBack}
              disabled={isCreating}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <button
              onClick={handleManualCreateBoard}
              disabled={isCreating}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isCreating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Board...
                </>
              ) : (
                <>
                  Create Board Manually
                  <svg className="inline-block w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
};