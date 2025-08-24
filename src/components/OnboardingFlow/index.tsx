import React, { useEffect } from 'react';
import { OnboardingState, ProjectInfo } from './types';
import { WelcomeStep } from './steps/WelcomeStep';
import { ProjectDescriptionStep } from './steps/ProjectDescriptionStep';
import { BoardCreationStep } from './steps/BoardCreationStep';
import { SetupCompleteStep } from './steps/SetupCompleteStep';
import { ProgressIndicator } from './ProgressIndicator';
import { useOnboardingPersistence } from '../../hooks/useOnboardingPersistence';

const STEPS = [
  { title: 'Welcome', component: WelcomeStep },
  { title: 'Project Details', component: ProjectDescriptionStep },
  { title: 'Create Board', component: BoardCreationStep },
  { title: 'Complete', component: SetupCompleteStep }
];

export const OnboardingFlow: React.FC = () => {
  const { state, updateState, clearPersistedState } = useOnboardingPersistence({
    currentStep: 0,
    projectInfo: {},
    isCompleted: false
  });

  // Clear persisted state when onboarding is completed
  useEffect(() => {
    if (state.isCompleted) {
      clearPersistedState();
    }
  }, [state.isCompleted, clearPersistedState]);

  const handleNext = () => {
    if (state.currentStep < STEPS.length - 1) {
      updateState({
        currentStep: state.currentStep + 1
      });
    }
  };

  const handleBack = () => {
    if (state.currentStep > 0) {
      updateState({
        currentStep: state.currentStep - 1
      });
    }
  };

  const handleUpdateProjectInfo = (updates: Partial<ProjectInfo>) => {
    updateState({
      projectInfo: {
        ...state.projectInfo,
        ...updates
      }
    });
  };

  const CurrentStepComponent = STEPS[state.currentStep].component;

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Project Setup Wizard</h1>
          </div>
          <div className="text-sm text-gray-500">
            Step {state.currentStep + 1} of {STEPS.length}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          {/* Progress Indicator */}
          <div className="mb-4">
            <ProgressIndicator
              currentStep={state.currentStep}
              totalSteps={STEPS.length}
              steps={STEPS}
            />
          </div>

          {/* Step Content */}
          <div className="bg-white rounded-xl shadow-lg p-6 flex-1 flex flex-col min-h-0">
            <CurrentStepComponent
              projectInfo={state.projectInfo}
              onNext={handleNext}
              onBack={handleBack}
              onUpdate={handleUpdateProjectInfo}
            />
          </div>

          {/* Skip Option (only on first steps) */}
          {state.currentStep < 2 && (
            <div className="text-center mt-6">
              <button
                onClick={() => {
                  localStorage.setItem('onboarding-completed', 'true');
                  window.location.reload();
                }}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                Skip setup (use defaults)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};