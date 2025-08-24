import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConfigurationStorage } from '../hooks/useConfigurationStorage';
import { convexConfig } from '../services/convexConfiguration';
import { setupDetection } from '../services/setupDetection';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { 
    configuration, 
    updateConfiguration, 
    clearConfiguration,
    isConfigured,
    isMigrated,
    isLoading,
    error 
  } = useConfigurationStorage();

  const [formData, setFormData] = useState({
    convexUrl: '',
    anthropicApiKey: '',
    githubToken: '',
    githubOwner: '',
    githubRepo: '',
    enableAiFeatures: true,
    enableGithubIntegration: false
  });

  const [testResults, setTestResults] = useState<{
    convex?: { success: boolean; message: string };
    anthropic?: { success: boolean; message: string };
    github?: { success: boolean; message: string };
  }>({});

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    setFormData({
      convexUrl: configuration.convexUrl || '',
      anthropicApiKey: configuration.anthropicApiKey || '',
      githubToken: configuration.githubToken || '',
      githubOwner: configuration.githubOwner || '',
      githubRepo: configuration.githubRepo || '',
      enableAiFeatures: configuration.enableAiFeatures ?? true,
      enableGithubIntegration: configuration.enableGithubIntegration ?? false
    });
  }, [configuration]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const testConvexConnection = async () => {
    if (!formData.convexUrl) {
      setTestResults(prev => ({
        ...prev,
        convex: { success: false, message: 'Please enter a Convex URL' }
      }));
      return;
    }

    const result = await convexConfig.testConnection(formData.convexUrl);
    setTestResults(prev => ({
      ...prev,
      convex: {
        success: result.success,
        message: result.success ? 'Connection successful!' : result.error || 'Connection failed'
      }
    }));
  };

  const testAnthropicConnection = async () => {
    if (!formData.anthropicApiKey) {
      setTestResults(prev => ({
        ...prev,
        anthropic: { success: false, message: 'Please enter an API key' }
      }));
      return;
    }

    // Simulate API key validation
    const isValid = formData.anthropicApiKey.startsWith('sk-ant-');
    setTestResults(prev => ({
      ...prev,
      anthropic: {
        success: isValid,
        message: isValid ? 'API key format valid!' : 'Invalid API key format (should start with sk-ant-)'
      }
    }));
  };

  const testGithubConnection = async () => {
    if (!formData.githubToken) {
      setTestResults(prev => ({
        ...prev,
        github: { success: false, message: 'Please enter a GitHub token' }
      }));
      return;
    }

    // Simulate token validation
    const isValid = formData.githubToken.startsWith('ghp_') || formData.githubToken.startsWith('github_pat_');
    setTestResults(prev => ({
      ...prev,
      github: {
        success: isValid,
        message: isValid ? 'Token format valid!' : 'Invalid token format'
      }
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage('');

    try {
      const success = await updateConfiguration(formData);
      
      if (success) {
        setSaveMessage('Configuration saved successfully!');
        setupDetection.clearCache();
      } else {
        setSaveMessage('Failed to save configuration');
      }
    } catch (err) {
      setSaveMessage('Error saving configuration: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveMessage(''), 5000);
    }
  };

  const handleReset = () => {
    setFormData({
      convexUrl: configuration.convexUrl || '',
      anthropicApiKey: configuration.anthropicApiKey || '',
      githubToken: configuration.githubToken || '',
      githubOwner: configuration.githubOwner || '',
      githubRepo: configuration.githubRepo || '',
      enableAiFeatures: configuration.enableAiFeatures ?? true,
      enableGithubIntegration: configuration.enableGithubIntegration ?? false
    });
    setTestResults({});
    setSaveMessage('');
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all configuration? This will require re-running setup.')) {
      clearConfiguration();
      navigate('/setup');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg">
          <div className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Configuration Settings</h1>
              <button
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mt-1 text-sm text-gray-600">
              Manage your application configuration and integrations
            </p>
          </div>

          <div className="p-6 space-y-6">
            {/* Storage Status */}
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium text-blue-900">
                  Storage Status: {isMigrated ? 'Synchronized with Convex' : 'Local Storage Only'}
                </span>
              </div>
            </div>

            {/* Convex Configuration */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Database Configuration</h2>
              <div className="space-y-2">
                <label htmlFor="convexUrl" className="block text-sm font-medium text-gray-700">
                  Convex URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    id="convexUrl"
                    name="convexUrl"
                    value={formData.convexUrl}
                    onChange={handleInputChange}
                    placeholder="https://your-app.convex.cloud"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={testConvexConnection}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                  >
                    Test
                  </button>
                </div>
                {testResults.convex && (
                  <p className={`text-sm ${testResults.convex.success ? 'text-green-600' : 'text-red-600'}`}>
                    {testResults.convex.message}
                  </p>
                )}
              </div>
            </div>

            {/* AI Configuration */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">AI Configuration</h2>
              <div className="space-y-2">
                <label htmlFor="anthropicApiKey" className="block text-sm font-medium text-gray-700">
                  Anthropic API Key
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    id="anthropicApiKey"
                    name="anthropicApiKey"
                    value={formData.anthropicApiKey}
                    onChange={handleInputChange}
                    placeholder="sk-ant-..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={testAnthropicConnection}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                  >
                    Test
                  </button>
                </div>
                {testResults.anthropic && (
                  <p className={`text-sm ${testResults.anthropic.success ? 'text-green-600' : 'text-red-600'}`}>
                    {testResults.anthropic.message}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="enableAiFeatures"
                  name="enableAiFeatures"
                  checked={formData.enableAiFeatures}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor="enableAiFeatures" className="text-sm text-gray-700">
                  Enable AI features
                </label>
              </div>
            </div>

            {/* GitHub Configuration */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">GitHub Integration</h2>
              <div className="space-y-2">
                <label htmlFor="githubToken" className="block text-sm font-medium text-gray-700">
                  GitHub Token
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    id="githubToken"
                    name="githubToken"
                    value={formData.githubToken}
                    onChange={handleInputChange}
                    placeholder="ghp_... or github_pat_..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={testGithubConnection}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                  >
                    Test
                  </button>
                </div>
                {testResults.github && (
                  <p className={`text-sm ${testResults.github.success ? 'text-green-600' : 'text-red-600'}`}>
                    {testResults.github.message}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="githubOwner" className="block text-sm font-medium text-gray-700">
                    GitHub Owner
                  </label>
                  <input
                    type="text"
                    id="githubOwner"
                    name="githubOwner"
                    value={formData.githubOwner}
                    onChange={handleInputChange}
                    placeholder="username or org"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="githubRepo" className="block text-sm font-medium text-gray-700">
                    Repository Name
                  </label>
                  <input
                    type="text"
                    id="githubRepo"
                    name="githubRepo"
                    value={formData.githubRepo}
                    onChange={handleInputChange}
                    placeholder="repository-name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="enableGithubIntegration"
                  name="enableGithubIntegration"
                  checked={formData.enableGithubIntegration}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor="enableGithubIntegration" className="text-sm text-gray-700">
                  Enable GitHub integration
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t">
              <button
                onClick={handleClearAll}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-md"
              >
                Clear All Configuration
              </button>
              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                >
                  Reset Changes
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Configuration'}
                </button>
              </div>
            </div>

            {/* Save Message */}
            {saveMessage && (
              <div className={`p-3 rounded-md text-sm ${
                saveMessage.includes('success') 
                  ? 'bg-green-50 text-green-800' 
                  : 'bg-red-50 text-red-800'
              }`}>
                {saveMessage}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 text-red-800 rounded-md text-sm">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};