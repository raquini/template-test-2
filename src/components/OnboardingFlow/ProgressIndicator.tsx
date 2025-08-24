import React from 'react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  steps: Array<{
    title: string;
    icon?: React.ReactNode;
  }>;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
  steps
}) => {
  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-0.5 bg-gray-200"></div>
        </div>
        <div className="absolute inset-0 flex items-center">
          <div 
            className="h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500"
            style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
          ></div>
        </div>
        
        {/* Step Indicators */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const isUpcoming = index > currentStep;
            
            return (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    transition-all duration-300 transform font-bold
                    ${isCompleted 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 scale-100' 
                      : isCurrent
                      ? 'bg-white border-2 border-blue-600 scale-110 ring-4 ring-blue-100'
                      : 'bg-white border-2 border-gray-300 scale-100'
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className={`text-sm font-bold ${isCurrent ? 'text-blue-600' : 'text-gray-500'}`}>
                      {index + 1}
                    </span>
                  )}
                </div>
                
                <div className="mt-2 text-center">
                  <p className={`text-xs font-medium ${
                    isCurrent ? 'text-gray-900' : isCompleted ? 'text-gray-700' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};