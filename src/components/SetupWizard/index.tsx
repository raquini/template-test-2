import React, { useState } from 'react';
import { WelcomeStep } from './WelcomeStep';
import { ConvexStep } from './ConvexStep';
import { CompleteStep } from './CompleteStep';
import { WizardStep, SetupConfiguration, WizardStepConfig } from './types';
import { setupDetection } from '../../services/setupDetection';

const WIZARD_STEPS: WizardStepConfig[] = [
  {
    id: 'welcome',
    title: 'Welcome',
    description: 'Get started with Meta-Application',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'convex',
    title: 'Convex Setup',
    description: 'Configure your database',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
  },
  {
    id: 'complete',
    title: 'Complete',
    description: 'Ready to build',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

interface SetupWizardProps {
  onComplete?: () => void;
}

export const SetupWizard: React.FC<SetupWizardProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState<WizardStep>('welcome');
  const [configuration, setConfiguration] = useState<SetupConfiguration>({});

  const currentStepIndex = WIZARD_STEPS.findIndex(s => s.id === currentStep);
  const currentStepConfig = WIZARD_STEPS[currentStepIndex];

  const handleNext = async () => {
    if (currentStep === 'welcome') {
      setCurrentStep('convex');
    } else if (currentStep === 'convex') {
      // Save configuration and move to complete
      if (configuration.convexUrl) {
        setupDetection.saveConfiguration({ convexUrl: configuration.convexUrl });
      }
      setCurrentStep('complete');
    } else if (currentStep === 'complete') {
      // Call onComplete callback if provided, otherwise reload
      if (onComplete) {
        onComplete();
      } else {
        window.location.reload();
      }
    }
  };

  const handleBack = () => {
    if (currentStep === 'convex') {
      setCurrentStep('welcome');
    }
  };

  const handleConfigChange = (config: Partial<SetupConfiguration>) => {
    setConfiguration(prev => ({ ...prev, ...config }));
  };

  const renderStep = () => {
    const props = {
      configuration,
      onConfigChange: handleConfigChange,
      onNext: handleNext,
      onBack: handleBack,
      isFirstStep: currentStepIndex === 0,
      isLastStep: currentStepIndex === WIZARD_STEPS.length - 1,
    };

    switch (currentStep) {
      case 'welcome':
        return <WelcomeStep {...props} />;
      case 'convex':
        return <ConvexStep {...props} />;
      case 'complete':
        return <CompleteStep {...props} />;
      default:
        return <WelcomeStep {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
        {/* Progress bar */}
        <div className="border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            {WIZARD_STEPS.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${
                  index < WIZARD_STEPS.length - 1 ? 'flex-1' : ''
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center
                      ${
                        index <= currentStepIndex
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-400'
                      }
                    `}
                  >
                    {index < currentStepIndex ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      index <= currentStepIndex ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-500">{step.description}</p>
                  </div>
                </div>
                {index < WIZARD_STEPS.length - 1 && (
                  <div className="flex-1 mx-4">
                    <div className="h-0.5 bg-gray-200">
                      <div
                        className="h-0.5 bg-blue-600 transition-all duration-300"
                        style={{
                          width: index < currentStepIndex ? '100%' : '0%',
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="p-8">
          {renderStep()}
        </div>
      </div>
    </div>
  );
};