import { FC } from 'react';

interface TaskImplementationSectionProps {
  task: any;
}

export const TaskImplementationSection: FC<TaskImplementationSectionProps> = ({ task }) => {
  return (
    <div className="border-t pt-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Implementation Details</h3>
      
      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Approach</h4>
          <p className="text-gray-600">{task.implementationApproach}</p>
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-2">Current State</h4>
          <p className="text-gray-600">{task.currentStateDescription}</p>
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-2">Desired State</h4>
          <p className="text-gray-600">{task.desiredStateDescription}</p>
        </div>

        {task.implementationSteps && task.implementationSteps.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Implementation Steps</h4>
            <ol className="space-y-2">
              {task.implementationSteps.map((step: any) => (
                <StepItem key={step.stepNumber} step={step} />
              ))}
            </ol>
          </div>
        )}

        <ConstraintsSection 
          assumptions={task.assumptions}
          constraints={task.constraints}
          outOfScope={task.outOfScope}
        />
      </div>
    </div>
  );
};

const StepItem: FC<{ step: any }> = ({ step }) => (
  <li className="flex gap-3 p-3 bg-gray-50 rounded-lg">
    <span className="font-semibold text-blue-600">{step.stepNumber}.</span>
    <div className="flex-1">
      <p className="font-medium text-gray-800">{step.title}</p>
      <p className="text-sm text-gray-600 mt-1">{step.description}</p>
      {step.expectedOutcome && (
        <p className="text-sm text-green-600 mt-1">✓ {step.expectedOutcome}</p>
      )}
    </div>
  </li>
);

const ConstraintsSection: FC<{ assumptions: string[]; constraints: string[]; outOfScope: string[] }> = 
  ({ assumptions, constraints, outOfScope }) => (
  <div className="grid md:grid-cols-3 gap-4">
    <ListSection title="Assumptions" items={assumptions} color="blue" />
    <ListSection title="Constraints" items={constraints} color="orange" />
    <ListSection title="Out of Scope" items={outOfScope} color="gray" />
  </div>
);

const ListSection: FC<{ title: string; items: string[]; color: string }> = ({ title, items, color }) => (
  <div>
    <h5 className={`font-medium text-${color}-700 mb-1`}>{title}</h5>
    <ul className="text-sm text-gray-600 space-y-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start">
          <span className={`text-${color}-500 mr-1`}>•</span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);