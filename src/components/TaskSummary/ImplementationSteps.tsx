import { FC } from 'react';

interface Step {
  title: string;
}

interface ImplementationStepsProps {
  steps: Step[];
}

export const ImplementationSteps: FC<ImplementationStepsProps> = ({ steps }) => (
  <div className="bg-gray-900/70 border border-gray-700 rounded-lg p-3">
    <h4 className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
      <span>📋</span>
      Implementation Steps ({steps.length})
    </h4>
    <ul className="space-y-1">
      {steps.slice(0, 3).map((step, index) => (
        <li key={index} className="text-sm text-gray-400 flex items-start gap-2">
          <span className="text-indigo-400 font-semibold">{index + 1}.</span>
          <span>{step.title}</span>
        </li>
      ))}
      {steps.length > 3 && (
        <li className="text-sm text-gray-600 italic ml-4">
          +{steps.length - 3} more steps...
        </li>
      )}
    </ul>
  </div>
);