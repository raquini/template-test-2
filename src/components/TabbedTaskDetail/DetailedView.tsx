import { FC } from 'react';
import { DetailedViewProps } from './types';
import { CollapsibleSection } from './CollapsibleSection';
import { MetadataSection } from './MetadataSection';
import { ProblemSolutionSection, ImplementationDetailsSection } from './DetailedSections';
import { TestingSection } from './TestingSection';
import { AcceptanceSection } from './AcceptanceSection';

export const DetailedView: FC<DetailedViewProps> = ({ task }) => (
  <div className="space-y-4">
    <CollapsibleSection title="Metadata" icon="📊" defaultOpen={true}>
      <MetadataSection task={task} />
    </CollapsibleSection>

    <CollapsibleSection title="Problem & Solution" icon="🎯" defaultOpen={true}>
      <ProblemSolutionSection task={task} />
    </CollapsibleSection>

    <CollapsibleSection title="Implementation Details" icon="🛠️" defaultOpen={true}>
      <ImplementationDetailsSection task={task} />
    </CollapsibleSection>

    {task.testSpecs && (
      <CollapsibleSection title="Testing Specifications" icon="🧪" defaultOpen={false}>
        <TestingSection testSpecs={task.testSpecs} />
      </CollapsibleSection>
    )}

    {task.acceptanceCriteria && (
      <CollapsibleSection title="Acceptance Criteria" icon="✅" defaultOpen={false}>
        <AcceptanceSection criteria={task.acceptanceCriteria.criteria} />
      </CollapsibleSection>
    )}

    {task.aiGuidance && (
      <CollapsibleSection title="AI Guidance" icon="🤖" defaultOpen={false}>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-gray-700">Approach</h4>
            <p className="text-sm text-gray-600">{task.aiGuidance.approach}</p>
          </div>
        </div>
      </CollapsibleSection>
    )}
  </div>
);