import { FC } from 'react';

interface TaskValidationSectionProps {
  task: any;
}

export const TaskValidationSection: FC<TaskValidationSectionProps> = ({ task }) => {
  return (
    <div className="border-t pt-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Validation & Acceptance</h3>
      
      <div className="space-y-4">
        {task.acceptanceCriteria && (
          <>
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Acceptance Criteria</h4>
              <ul className="space-y-1">
                {task.acceptanceCriteria.criteria.map((criterion: string, i: number) => (
                  <li key={i} className="flex items-start">
                    <CheckIcon />
                    <span className="text-gray-600">{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-2">Validation Steps</h4>
              <ol className="space-y-2">
                {task.acceptanceCriteria.validationSteps.map((step: string, i: number) => (
                  <ValidationStep key={i} step={step} number={i + 1} />
                ))}
              </ol>
            </div>
          </>
        )}

        {task.aiGuidance && (
          <AiGuidanceSection guidance={task.aiGuidance} />
        )}
      </div>
    </div>
  );
};

const CheckIcon: FC = () => (
  <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ValidationStep: FC<{ step: string; number: number }> = ({ step, number }) => (
  <li className="flex gap-3 p-2 hover:bg-gray-50 rounded">
    <span className="font-semibold text-purple-600">{number}.</span>
    <span className="text-gray-600">{step}</span>
  </li>
);

const AiGuidanceSection: FC<{ guidance: any }> = ({ guidance }) => (
  <div className="bg-blue-50 p-4 rounded-lg">
    <h4 className="font-medium text-blue-900 mb-2">AI Implementation Guidance</h4>
    <div className="space-y-2 text-sm">
      <GuidanceItem title="Approach" content={guidance.approach} />
      <GuidanceList title="Success Indicators" items={guidance.successIndicators} color="green" />
      <GuidanceList title="Patterns to Avoid" items={guidance.avoidPatterns} color="red" />
    </div>
  </div>
);

const GuidanceItem: FC<{ title: string; content: string }> = ({ title, content }) => (
  <div>
    <span className="font-medium text-blue-800">{title}:</span>
    <span className="text-blue-700 ml-1">{content}</span>
  </div>
);

const GuidanceList: FC<{ title: string; items: string[]; color: string }> = ({ title, items, color }) => (
  <div>
    <span className={`font-medium text-${color}-800`}>{title}:</span>
    <ul className={`ml-4 text-${color}-700`}>
      {items.map((item, i) => (
        <li key={i}>• {item}</li>
      ))}
    </ul>
  </div>
);