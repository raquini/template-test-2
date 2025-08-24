import React from 'react';
import { WizardStepProps } from './types';

export const CompleteStep: React.FC<WizardStepProps> = ({ configuration, onNext }) => {
  const hasOptionalConfigs = configuration.githubToken || configuration.aiApiKey;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Setup Complete!</h2>
        <p className="text-gray-600">Your development environment is ready to use</p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-semibold text-green-900 mb-3">Configuration Summary</h3>
        <ul className="space-y-2 text-sm text-green-800">
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Convex database connected</span>
          </li>
          {configuration.githubToken && (
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>GitHub integration configured</span>
            </li>
          )}
          {configuration.aiApiKey && (
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>AI provider ({configuration.aiProvider}) configured</span>
            </li>
          )}
        </ul>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
        <p className="text-sm text-blue-800 mb-3">
          You'll now be guided through creating your first project board with AI assistance.
        </p>
        <ul className="space-y-1 text-sm text-blue-700">
          <li>• Describe your project idea</li>
          <li>• AI will generate a project structure</li>
          <li>• Review and customize the generated plan</li>
          <li>• Start building with automated task management</li>
        </ul>
      </div>

      {!hasOptionalConfigs && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <p className="text-xs text-gray-600 text-center">
            <strong>Tip:</strong> You can configure GitHub and AI integrations later in Settings
          </p>
        </div>
      )}

      <div className="flex justify-center">
        <button
          onClick={onNext}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Start Building
        </button>
      </div>
    </div>
  );
};