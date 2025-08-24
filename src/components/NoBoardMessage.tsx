import React from 'react';
import { useNavigate } from 'react-router-dom';

export const NoBoardMessage: React.FC = () => {
  const navigate = useNavigate();
  
  const handleResetOnboarding = () => {
    localStorage.removeItem('meta-app-first-run-completed');
    localStorage.removeItem('currentBoardId');
    window.location.reload();
  };
  
  return (
    <div className="h-full flex items-center justify-center bg-gray-50">
      <div className="max-w-md text-center p-8 bg-white rounded-lg shadow-sm">
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Board Selected</h2>
        <p className="text-gray-600 mb-6">
          You haven't created or selected a project board yet. 
          Start by creating a new project through the onboarding process.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={handleResetOnboarding}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Start New Project
          </button>
          
          <button
            onClick={() => navigate('/settings')}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Go to Settings
          </button>
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <p className="text-sm text-gray-500">
            <strong>Tip:</strong> If you've already created a board but it's not showing, 
            check your browser's localStorage or try refreshing the page.
          </p>
        </div>
      </div>
    </div>
  );
};