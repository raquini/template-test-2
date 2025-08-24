import React, { useState } from 'react';
import { WizardStepProps } from './types';
import { convexConfig } from '../../services/convexConfiguration';

export const ConvexStep: React.FC<WizardStepProps> = ({ 
  configuration, 
  onConfigChange, 
  onNext, 
  onBack 
}) => {
  const [url, setUrl] = useState(configuration.convexUrl || '');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showTroubleshooting, setShowTroubleshooting] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState('');

  const validateUrl = (inputUrl: string): boolean => {
    try {
      const urlObj = new URL(inputUrl);
      return urlObj.protocol === 'https:' && urlObj.hostname.includes('convex.cloud');
    } catch {
      return false;
    }
  };

  const handleTest = async () => {
    if (!url) {
      setTestResult({ success: false, message: 'Please enter a Convex URL' });
      return;
    }

    const parsedConfig = convexConfig.parseConvexUrl(url);
    if (!parsedConfig) {
      setTestResult({ 
        success: false, 
        message: 'Invalid URL format. Should be like: https://your-project.convex.cloud' 
      });
      setShowTroubleshooting(true);
      return;
    }

    setIsTesting(true);
    setTestResult(null);
    setShowTroubleshooting(false);

    const testResponse = await convexConfig.testConnection(url);
    
    if (testResponse.success) {
      // Save configuration
      convexConfig.saveConfiguration(url);
      setTestResult({ 
        success: true, 
        message: `Connection successful! Connected to deployment: ${parsedConfig.deployment}` 
      });
      onConfigChange({ convexUrl: url });
    } else {
      setTestResult({ 
        success: false, 
        message: testResponse.error || 'Could not connect to Convex. Check the URL and ensure your deployment is running.' 
      });
      setShowTroubleshooting(true);
    }
    
    setIsTesting(false);
  };

  const canProceed = testResult?.success === true;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Configure Convex Database</h2>
        <p className="text-gray-600">Connect your application to Convex for real-time data sync</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-3">Step 1: Initialize Convex</h3>
        <p className="text-sm text-blue-800 mb-3">Open a terminal in your project directory and run:</p>
        <div className="bg-gray-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">Terminal</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText('npx convex dev');
                // Visual feedback could be added here
              }}
              className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
            >
              Copy Command
            </button>
          </div>
          <div className="font-mono text-sm text-green-400">
            $ npx convex dev
          </div>
          {terminalOutput && (
            <div className="mt-2 text-xs text-gray-400 font-mono whitespace-pre-wrap">
              {terminalOutput}
            </div>
          )}
        </div>
        <div className="mt-3 space-y-2 text-xs text-blue-700">
          <p className="flex items-start">
            <svg className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            This command will create a new Convex project if one doesn't exist
          </p>
          <p className="flex items-start">
            <svg className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            You'll see your deployment URL in the terminal output
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="convex-url" className="block text-sm font-medium text-gray-700 mb-1">
            Step 2: Enter your Convex URL
          </label>
          <input
            id="convex-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://your-project.convex.cloud"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            You'll find this URL in the terminal output after running the command above
          </p>
          <details className="mt-2">
            <summary className="text-xs text-blue-600 cursor-pointer hover:text-blue-700">
              Show example output
            </summary>
            <div className="mt-2 p-2 bg-gray-50 rounded text-xs font-mono text-gray-600">
              <div>✔ Provisioned a dev deployment and saved its name as CONVEX_DEPLOYMENT</div>
              <div className="text-blue-600 font-bold">Your URL: https://gentle-panda-123.convex.cloud</div>
              <div>✔ Convex functions ready! (1.39s)</div>
            </div>
          </details>
        </div>

        <button
          onClick={handleTest}
          disabled={!url || isTesting}
          className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isTesting ? 'Testing Connection...' : 'Test Connection'}
        </button>

        {testResult && (
          <div className={`p-3 rounded-lg ${
            testResult.success 
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            <div className="flex items-center">
              {testResult.success ? (
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
              <span className="text-sm">{testResult.message}</span>
            </div>
          </div>
        )}

        {showTroubleshooting && (
          <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <h4 className="text-sm font-semibold text-amber-900 mb-2">Troubleshooting Tips</h4>
            <ul className="space-y-1 text-xs text-amber-800">
              <li className="flex items-start">
                <span className="mr-1">•</span>
                <span>Make sure the URL starts with https:// and ends with .convex.cloud</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1">•</span>
                <span>Check that npx convex dev is still running in your terminal</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1">•</span>
                <span>Look for the deployment URL in the terminal output (it appears after "Give us feedback")</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1">•</span>
                <span>If you see errors, try running: npx convex deploy</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
};