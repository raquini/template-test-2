import { FC } from 'react';

interface SectionProps {
  task: any;
}

export const ProblemSolutionSection: FC<SectionProps> = ({ task }) => (
  <div className="space-y-4">
    <div>
      <h4 className="font-semibold text-gray-700 mb-2">Problem Statement</h4>
      <p className="text-gray-600">{task.problemStatement}</p>
    </div>
    <div>
      <h4 className="font-semibold text-gray-700 mb-2">Current State</h4>
      <p className="text-gray-600">{task.currentStateDescription}</p>
    </div>
    <div>
      <h4 className="font-semibold text-gray-700 mb-2">Desired State</h4>
      <p className="text-gray-600">{task.desiredStateDescription}</p>
    </div>
    <div>
      <h4 className="font-semibold text-gray-700 mb-2">Business Value</h4>
      <p className="text-gray-600">{task.businessValue}</p>
    </div>
  </div>
);

export const ImplementationDetailsSection: FC<SectionProps> = ({ task }) => (
  <div className="space-y-4">
    <div>
      <h4 className="font-semibold text-gray-700 mb-2">Approach</h4>
      <p className="text-gray-600">{task.implementationApproach}</p>
    </div>
    {task.implementationSteps?.length > 0 && (
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Steps</h4>
        <ol className="space-y-3">
          {task.implementationSteps.map((step: any, index: number) => (
            <li key={index} className="flex gap-3">
              <span className="font-semibold text-blue-600">{index + 1}.</span>
              <div className="flex-1">
                <p className="font-medium">{step.title}</p>
                <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                {step.expectedOutcome && (
                  <p className="text-sm text-green-600 mt-1">
                    Expected: {step.expectedOutcome}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    )}
  </div>
);