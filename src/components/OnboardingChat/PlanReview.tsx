import React from 'react';
import { ProjectPlan } from './types';

interface PlanReviewProps {
  plan: ProjectPlan;
  onApprove: () => void;
  onRefine: () => void;
  isCreating: boolean;
}

export const PlanReview: React.FC<PlanReviewProps> = ({ 
  plan, 
  onApprove, 
  onRefine,
  isCreating 
}) => {
  return (
    <div className="h-full flex flex-col p-6 bg-gray-50">
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Project Overview
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-500">Board Name</label>
              <p className="text-sm font-semibold text-gray-900">{plan.boardName}</p>
            </div>
            
            <div>
              <label className="text-xs font-medium text-gray-500">Application Description</label>
              <p className="text-sm text-gray-700">{plan.applicationDescription}</p>
            </div>
            
            {(plan.projectType || plan.teamSize || plan.timeline) && (
              <div className="grid grid-cols-2 gap-3">
                {plan.projectType && (
                  <div>
                    <label className="text-xs font-medium text-gray-500">Type</label>
                    <p className="text-sm text-gray-700 capitalize">{plan.projectType.replace('-', ' ')}</p>
                  </div>
                )}
                {plan.teamSize && (
                  <div>
                    <label className="text-xs font-medium text-gray-500">Team Size</label>
                    <p className="text-sm text-gray-700 capitalize">{plan.teamSize}</p>
                  </div>
                )}
                {plan.timeline && (
                  <div>
                    <label className="text-xs font-medium text-gray-500">Timeline</label>
                    <p className="text-sm text-gray-700">{plan.timeline}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Key Features
          </h3>
          <div className="space-y-2">
            {plan.keyFeatures.map((feature, index) => (
              <div key={index} className="flex items-start">
                <span className="text-blue-500 mr-2 mt-0.5">•</span>
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Architecture & Implementation
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-500">Architecture</label>
              <p className="text-sm text-gray-700">{plan.architecture}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500">Implementation Approach</label>
              <p className="text-sm text-gray-700">{plan.implementationApproach}</p>
            </div>
          </div>
        </div>

        {plan.developmentPhases && plan.developmentPhases.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              Development Phases
            </h3>
            <div className="space-y-3">
              {plan.developmentPhases.map((phase, index) => (
                <div key={index} className="border-l-2 border-purple-200 pl-4">
                  <h4 className="text-sm font-semibold text-gray-900">{phase.phase}</h4>
                  <p className="text-xs text-gray-600 mb-1">{phase.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {phase.deliverables.map((deliverable, idx) => (
                      <span key={idx} className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {plan.techStack && plan.techStack.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {plan.techStack.map((tech, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Board Structure
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {plan.boardStructure.columns.map((column, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center mb-1">
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    index === 0 ? 'bg-gray-400' :
                    index === 1 ? 'bg-blue-400' :
                    index === 2 ? 'bg-yellow-400' :
                    index === 3 ? 'bg-purple-400' :
                    index === 4 ? 'bg-green-400' :
                    'bg-red-400'
                  }`}></div>
                  <h4 className="text-sm font-medium text-gray-900">{column.name}</h4>
                </div>
                <p className="text-xs text-gray-600">{column.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t bg-white">
        <div className="flex justify-between items-center">
          <button
            onClick={onRefine}
            disabled={isCreating}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Refine Plan
          </button>
          <button
            onClick={onApprove}
            disabled={isCreating}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isCreating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                Creating Project...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Create Project & Board
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};