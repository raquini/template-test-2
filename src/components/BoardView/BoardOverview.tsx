import React from 'react';

interface BoardOverviewProps {
  board: any; // We'll use any for now to avoid complex type definitions
}

export const BoardOverview: React.FC<BoardOverviewProps> = ({ board }) => {
  return (
    <div className="space-y-6">
      <InfoSection title="Project Details">
        <InfoRow label="Board Name" value={board.boardName || board.name} />
        <InfoRow label="Project Type" value={board.projectType || 'Not specified'} />
        <InfoRow label="Team Size" value={board.teamSize || 'Not specified'} />
        <InfoRow label="Timeline" value={board.timeline || 'Not specified'} />
        <InfoRow label="Created" value={new Date(board.createdAt).toLocaleDateString()} />
      </InfoSection>

      <InfoSection title="Application Description">
        <p className="text-gray-700">
          {board.applicationDescription || board.description || 'No description provided'}
        </p>
      </InfoSection>

      {board.keyFeatures && board.keyFeatures.length > 0 && (
        <InfoSection title="Key Features">
          <ul className="list-disc list-inside space-y-1">
            {board.keyFeatures.map((feature: string, index: number) => (
              <li key={index} className="text-gray-700">{feature}</li>
            ))}
          </ul>
        </InfoSection>
      )}

      {board.architecture && (
        <InfoSection title="Architecture">
          <p className="text-gray-700">{board.architecture}</p>
        </InfoSection>
      )}

      {board.developmentPhases && board.developmentPhases.length > 0 && (
        <InfoSection title="Development Phases">
          <div className="space-y-4">
            {board.developmentPhases.map((phase: any, index: number) => (
              <PhaseCard key={index} phase={phase} />
            ))}
          </div>
        </InfoSection>
      )}
    </div>
  );
};

interface InfoSectionProps {
  title: string;
  children: React.ReactNode;
}

const InfoSection: React.FC<InfoSectionProps> = ({ title, children }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">{title}</h2>
      {children}
    </div>
  );
};

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => {
  return (
    <div className="flex justify-between py-2 border-b last:border-0">
      <span className="text-gray-600">{label}:</span>
      <span className="text-gray-900 font-medium">{value}</span>
    </div>
  );
};

interface PhaseCardProps {
  phase: {
    phase: string;
    description: string;
    deliverables: string[];
  };
}

const PhaseCard: React.FC<PhaseCardProps> = ({ phase }) => {
  return (
    <div className="border-l-4 border-blue-600 pl-4">
      <h3 className="font-semibold text-gray-900">{phase.phase}</h3>
      <p className="text-gray-600 text-sm mt-1">{phase.description}</p>
      {phase.deliverables && phase.deliverables.length > 0 && (
        <div className="mt-2">
          <span className="text-sm font-medium text-gray-700">Deliverables:</span>
          <ul className="list-disc list-inside mt-1">
            {phase.deliverables.map((deliverable, idx) => (
              <li key={idx} className="text-sm text-gray-600">{deliverable}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};