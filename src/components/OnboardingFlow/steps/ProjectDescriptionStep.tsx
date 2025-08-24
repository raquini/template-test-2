import React, { useState } from 'react';
import { StepProps } from '../types';

const PROJECT_TYPES = [
  { value: 'web-app', label: 'Web Application', icon: '🌐' },
  { value: 'mobile-app', label: 'Mobile App', icon: '📱' },
  { value: 'api', label: 'API/Backend', icon: '⚡' },
  { value: 'library', label: 'Library/Package', icon: '📦' },
  { value: 'other', label: 'Other', icon: '🔧' }
];

const TEAM_SIZES = [
  { value: 'solo', label: 'Solo Developer' },
  { value: 'small', label: 'Small Team (2-5)' },
  { value: 'medium', label: 'Medium Team (6-20)' },
  { value: 'large', label: 'Large Team (20+)' }
];

const COMMON_TECH = [
  'React', 'TypeScript', 'Node.js', 'Python', 'Next.js', 
  'Vue.js', 'Angular', 'Express', 'Django', 'FastAPI',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes'
];

export const ProjectDescriptionStep: React.FC<StepProps> = ({ 
  projectInfo, 
  onUpdate, 
  onNext, 
  onBack 
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [techInput, setTechInput] = useState('');

  const validateAndNext = () => {
    const newErrors: Record<string, string> = {};
    
    if (!projectInfo.name?.trim()) {
      newErrors.name = 'Project name is required';
    }
    
    if (!projectInfo.description?.trim()) {
      newErrors.description = 'Project description is required';
    }
    
    if (!projectInfo.type) {
      newErrors.type = 'Please select a project type';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onNext();
  };

  const handleTechAdd = (tech: string) => {
    const currentTech = projectInfo.techStack || [];
    if (!currentTech.includes(tech)) {
      onUpdate({ techStack: [...currentTech, tech] });
    }
  };

  const handleTechRemove = (tech: string) => {
    const currentTech = projectInfo.techStack || [];
    onUpdate({ techStack: currentTech.filter(t => t !== tech) });
  };

  const handleCustomTechAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      handleTechAdd(techInput.trim());
      setTechInput('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto pr-2">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Tell us about your project
          </h2>
          <p className="text-gray-600">
            This information helps us create the perfect board structure for your needs
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Name *
            </label>
            <input
              type="text"
              value={projectInfo.name || ''}
              onChange={(e) => {
                onUpdate({ name: e.target.value });
                setErrors({ ...errors, name: '' });
              }}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="My Awesome Project"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Description *
            </label>
            <textarea
              value={projectInfo.description || ''}
              onChange={(e) => {
                onUpdate({ description: e.target.value });
                setErrors({ ...errors, description: '' });
              }}
              rows={3}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Describe what your project does, its main features, and goals..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Type *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {PROJECT_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => {
                    onUpdate({ type: type.value as any });
                    setErrors({ ...errors, type: '' });
                  }}
                  className={`p-2 border rounded-lg text-left transition-all ${
                    projectInfo.type === type.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-xl mr-2">{type.icon}</span>
                    <span className="text-xs font-medium">{type.label}</span>
                  </div>
                </button>
              ))}
            </div>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tech Stack
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {COMMON_TECH.map((tech) => (
                <button
                  key={tech}
                  onClick={() => 
                    projectInfo.techStack?.includes(tech) 
                      ? handleTechRemove(tech)
                      : handleTechAdd(tech)
                  }
                  className={`px-2 py-1 rounded-full text-xs font-medium transition-all ${
                    projectInfo.techStack?.includes(tech)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
            
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyPress={handleCustomTechAdd}
              className="w-full px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add custom technology (press Enter)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Team Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {TEAM_SIZES.map((size) => (
                <button
                  key={size.value}
                  onClick={() => onUpdate({ teamSize: size.value as any })}
                  className={`p-2 border rounded-lg text-left transition-all ${
                    projectInfo.teamSize === size.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <span className="text-xs font-medium">{size.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Timeline
            </label>
            <input
              type="text"
              value={projectInfo.timeline || ''}
              onChange={(e) => onUpdate({ timeline: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 3 months, Q1 2024, Ongoing"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={validateAndNext}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-md"
        >
          <span className="text-white">Continue</span>
          <svg className="inline-block w-5 h-5 ml-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  );
};